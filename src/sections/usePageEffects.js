import { useEffect } from 'react'

// Vanilla DOM behaviour from the original page (FAQ accordion, animated pills,
// service-card highlight, form validation + WhatsApp hand-off), run once after mount.
export default function usePageEffects() {
  useEffect(() => {
    const timers = []
    const setIv = (fn, ms) => { timers.push(window.setInterval(fn, ms)) }

    // FAQ: only one open at a time (fallback for browsers without details[name])
    var d = [].slice.call(document.querySelectorAll('#faqs details'))
    d.forEach(function (x) {
      x.addEventListener('toggle', function () {
        if (x.open) d.forEach(function (y) { if (y !== x) y.open = false })
      })
    })
    // FAQPage schema built from the visible FAQ so the wording always matches
    var s = document.createElement('script')
    s.type = 'application/ld+json'
    s.setAttribute('data-faq', '1')
    s.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: d.map(function (x) {
        return {
          '@type': 'Question',
          name: x.querySelector('summary').textContent,
          acceptedAnswer: {
            '@type': 'Answer',
            text: x.querySelector('p').textContent,
          },
        }
      }),
    })
    document.head.appendChild(s)

    // Why-matters: each pill flies to its tick and turns that tick into a box
    var hi = [].slice.call(document.querySelectorAll('#hl li'))
    var hp = [].slice.call(document.querySelectorAll('.gl .pl'))
    var hk = -1
    var rm = matchMedia('(prefers-reduced-motion:reduce)').matches
    var vis = true
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { vis = en[0].isIntersecting }).observe(document.getElementById('hl'))
    }
    function land(i) { hi[i].classList.add('done', (i % 4 === 0 || i % 4 === 3) ? 'd1' : 'd2') }
    function reset() {
      hi.forEach(function (e) { e.classList.remove('done', 'd1', 'd2') })
      hp.forEach(function (e) { e.classList.remove('on', 'gone') })
      hk = -1
    }
    function go(i) {
      hk = i
      var p = hp[i], t = hi[i]
      if (rm) { land(i); return }
      p.classList.add('on')
      var a = p.getBoundingClientRect()
      var b = t.getBoundingClientRect()
      var m = document.querySelector('.gl .ci img')
      var r = m.getBoundingClientRect()
      var R = i % 2 === 0
      var sx = r.left + r.width * (R ? 0.92 : 0.56) - a.width / 2
      var sy = r.top + r.height * (R ? 0.45 : 0.61) - a.height / 2
      var dx = b.left - sx
      var dy = b.top + (b.height - a.height) / 2 - sy
      var c = p.cloneNode(true)
      c.className = 'pl on'
      c.setAttribute('aria-hidden', 'true')
      c.style.cssText = 'position:fixed;left:' + sx + 'px;top:' + sy + 'px;margin:0;z-index:70;pointer-events:none;rotate:0deg;translate:0 0;animation:none'
      document.body.appendChild(c)
      m.animate([{ transform: 'none' }, { transform: 'translateX(6px) rotate(.8deg)' }, { transform: 'none' }], { duration: 350 })
      c.animate([
        { transform: 'translate(0,0) scale(.3)', opacity: 0 },
        { offset: 0.15, transform: 'translate(0,0) scale(1)', opacity: 1 },
        { offset: 0.55, transform: 'translate(' + dx * 0.55 + 'px,' + (dy * 0.55 - 70) + 'px) scale(1.1)', opacity: 1 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1)', opacity: 1 },
      ], { duration: 1100, easing: 'ease-in-out', fill: 'forwards' }).onfinish = function () {
        c.remove()
        land(i)
        p.classList.remove('on')
      }
    }
    function tick() {
      if (!vis) return
      if (hk >= hi.length - 1) {
        if (hk === hi.length - 1) { hk = hi.length; return }
        reset()
        return
      }
      go(hk + 1)
    }
    setIv(tick, 2200)

    // Services: boxes light up orange one after another and wiggle
    var sc = [].slice.call(document.querySelectorAll('#services .sv'))
    var sj = -1, sVis = true, sHov = false
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { sVis = en[0].isIntersecting }).observe(document.getElementById('services'))
    }
    sc.forEach(function (e) {
      e.addEventListener('mouseenter', function () { sHov = true; sc.forEach(function (x) { x.classList.remove('auto') }) })
      e.addEventListener('mouseleave', function () { sHov = false })
    })
    setIv(function () {
      if (!sVis || sHov) return
      sc.forEach(function (x) { x.classList.remove('auto') })
      sj = (sj + 1) % sc.length
      var c = sc[sj]
      void c.offsetWidth
      c.classList.add('auto')
    }, 2000)

    // Form
    var f = document.getElementById('lf')
    function err(id, m) { document.querySelector('[data-for="' + id + '"]').textContent = m; return !m }
    f.addEventListener('submit', function (e) {
      e.preventDefault()
      var v = function (i) { return f.elements[i].value.trim() }
      var ok = [
        err('n', v('name') ? '' : 'Please enter your name.'),
        err('p', /^[6-9]\d{9}$/.test(v('phone')) ? '' : 'Enter a valid 10-digit Indian mobile number.'),
        err('b', v('business') ? '' : 'Please enter your business type.'),
        err('s', v('service') ? '' : 'Please choose a service.'),
      ].every(Boolean)
      if (!ok) return
      var data = { name: v('name'), phone: v('phone'), business: v('business'), service: v('service'), page: window.location.href }
      var t = 'Hello Growthora, I would like a free digital marketing audit.\nName: ' + data.name + '\nPhone: ' + data.phone + '\nBusiness type: ' + data.business + '\nService needed: ' + data.service
      f.style.display = 'none'
      var ty = document.getElementById('ty')
      ty.style.display = 'block'
      ty.focus()
      window.open('https://wa.me/919005427979?text=' + encodeURIComponent(t), '_blank', 'noopener')
    })

    return () => {
      timers.forEach((t) => window.clearInterval(t))
      document.querySelectorAll('script[data-faq]').forEach((n) => n.remove())
    }
  }, [])
}
