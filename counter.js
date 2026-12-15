/* Közös látogatószámláló (GoatCounter). Minden oldal ezt tölti be: <script src="/counter.js" defer></script>
   Útvonal-szabályok:
     /                   -> /            (főoldal)
     /<könyv>/           -> /<könyv>/    (könyv index)
     /<könyv>/<fejezet>.html -> /<könyv>/fejezetek (könyvenként összegezve)
   Más oldalaknál (pl. ábrák) az alapértelmezett útvonal marad. */
(function () {
  window.goatcounter = {
    endpoint: 'https://szakkepzes-gellai.goatcounter.com/count',
    path: function (p) {
      p = p.replace(/\?.*$/, '').replace(/index\.html$/, '');
      var m = p.match(/^\/([^\/]+)\/[^\/]+\.html$/);
      return m ? '/' + m[1] + '/fejezetek' : p;
    }
  };
  var s = document.createElement('script');
  s.async = true;
  s.src = '//gc.zgo.at/count.js';
  document.head.appendChild(s);
})();
