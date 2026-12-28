# the HUD layout button is the first thing on the Controls tab (and so in the pause menu too)
r('<template id="ctl">\n','<template id="ctl">\n <button type="button" class="alt" data-hudedit="edit" >Customize HUD</button>\n',1)
r('#maps{display:grid;','[data-hudedit=edit].alt{border:calc(var(--w)*2) solid var(--hot);font-weight:700}\n#maps{display:grid;',1)
