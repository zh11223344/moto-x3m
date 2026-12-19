/* site-lock bypass for client review (get_game_files.py) */
(function(){
  var _spoof = "madpuffers.com";
  try {
    Object.defineProperty(document, 'URL', {
      get: function() { return 'https://' + _spoof + '/'; },
      configurable: true
    });
  } catch(e) {}
  console.log('[site-lock bypass] domain check will see: ' + _spoof);
})();
