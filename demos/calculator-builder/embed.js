// Formula Forge embed loader: turns <div data-formula-forge="slug"> into an
// auto-sized iframe of the published calculator.
;(function () {
  var origin = new URL(document.currentScript ? document.currentScript.src : location.href).origin
  document.querySelectorAll('[data-formula-forge]').forEach(function (el) {
    if (el.querySelector('iframe')) return
    var f = document.createElement('iframe')
    f.src = origin + '/c/' + encodeURIComponent(el.getAttribute('data-formula-forge')) + '?embed=1'
    f.title = 'Calculator'
    f.loading = 'lazy'
    f.style.cssText = 'border:0;width:100%;height:640px'
    el.appendChild(f)
  })
})()
