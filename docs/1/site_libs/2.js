window.headroom_prevent_pin=!1,window.document.addEventListener('DOMContentLoaded',function(){// initialize headroom for banner
var a=$('header').get(0),b=a.offsetHeight,c=new Headroom(a,{tolerance:5,onPin:function(){window.headroom_prevent_pin&&(window.headroom_prevent_pin=!1,c.unpin())}});// offset scroll location for banner on hash change
// (see: https://github.com/WickyNilliams/headroom.js/issues/38)
// responsive menu
// nav dropdowns
c.init(),window.location.hash&&c.unpin(),$(a).addClass('headroom--transition'),window.addEventListener('hashchange',function(){window.scrollTo(0,window.pageYOffset-(b+25))}),$('.distill-site-header').each(function(){var a=$(this),b=a.find('.nav-toggle');b.on('click',function(){a.toggleClass('responsive')})}),$('.nav-dropbtn').click(function(){$(this).next('.nav-dropdown-content').toggleClass('nav-dropdown-active'),$(this).parent().siblings('.nav-dropdown').children('.nav-dropdown-content').removeClass('nav-dropdown-active')}),$('body').click(function(){$('.nav-dropdown-content').removeClass('nav-dropdown-active')}),$('.nav-dropdown').click(function(a){a.stopPropagation()})});

// The loan details app moved from ambitious.shinyapps.io to Posit Connect Cloud.
// The resizer only accepts size messages from the address in the iframe's src, so
// replace the old frame with one that uses the new address directly.
window.document.addEventListener("DOMContentLoaded", function () {
  var oldApp = "https://ambitious.shinyapps.io/loan/";
  var newApp = "https://ambitious-analytics-loan.share.connect.posit.cloud/";
  var oldFrame = document.getElementById("myIframe");
  if (!oldFrame || oldFrame.src.indexOf(oldApp) !== 0) return;
  var frame = document.createElement("iframe");
  frame.id = "loanFrame";
  frame.src = newApp + oldFrame.src.slice(oldApp.length);
  frame.setAttribute("scrolling", "no");
  frame.setAttribute("frameborder", "0");
  oldFrame.parentNode.replaceChild(frame, oldFrame);
  if (window.iFrameResize) {
    window.iFrameResize({ heightCalculationMethod: "taggedElement" }, "#loanFrame");
  }
});
