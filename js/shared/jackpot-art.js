(function(){'use strict';
 const framed=new Set(['pot-low','chest-empty','chest-low','chest-growing','chest-full','vault-empty','vault-low','vault-growing','vault-full']);
 window.gameNightJackpotImage=function(design,stage){
   const id=design+'-'+stage;
   return 'assets/jackpots/'+id+(framed.has(id)?'-framed.svg':'.png');
 };
})();
