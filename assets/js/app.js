/* TechGear client-side interactions (vanilla JS, no backend) */
;(function(){
 /* Shorthand DOM helpers */
 function qs(s,sc){return (sc||document).querySelector(s)}
 function qsa(s,sc){return Array.from((sc||document).querySelectorAll(s))}
 
 /* Cart counter persistence using localStorage */
 function getCount(){try{return parseInt(localStorage.getItem('tg_cart_count')||'0',10)}catch(e){return 0}}
 function setCount(v){try{localStorage.setItem('tg_cart_count',String(v))}catch(e){}}
 
 /* Update all cart badges in navbar/buttons */
 function updateBadges(){
  var v=getCount()
  qsa('.cart-count').forEach(function(el){el.textContent=String(v)})
 }
 
 /* Increment cart on “Add to Cart” click */
 function addToCart(){
  var v=getCount()+1
  setCount(v)
  updateBadges()
  alert('Item added to cart')
 }
 
 /* Wire up all Add to Cart buttons on page */
 function bindCartButtons(){
  qsa('.add-to-cart').forEach(function(btn){
   btn.addEventListener('click',function(e){
    e.preventDefault()
    addToCart()
   })
  })
 }
 
 /* Basic email format validation */
 function validateEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
 
 /* Show/Hide password toggle using checkbox with data-target */
 function attachShowHide(){
  qsa('[data-toggle="password"]').forEach(function(t){
   var target=t.getAttribute('data-target')
   var input=target?qs(target):null
   if(!input)return
   t.addEventListener('change',function(){
    input.type=t.checked?'text':'password'
   })
  })
 }
 
 /* Render inline error message in nearest .field container */
 function error(el,msg){
  var holder=el.closest('.field')
  if(!holder)return
  var e=holder.querySelector('.error')
  if(e){e.textContent=msg||''}
 }
 
 /* Clear all .error elements in a given form */
 function clearErrors(f){qsa('.error',f).forEach(function(e){e.textContent=''})}
 
 /* Register form validation (client-side only) */
 function onRegister(){
  var f=qs('#register-form')
  if(!f)return
  f.addEventListener('submit',function(e){
   e.preventDefault()
   clearErrors(f)
   var name=qs('#reg-name').value.trim()
   var email=qs('#reg-email').value.trim()
   var pass=qs('#reg-pass').value
   var cpass=qs('#reg-cpass').value
   var phone=qs('#reg-phone').value.trim()
   var role=qs('#reg-role').value
   var addr=qs('#reg-addr').value.trim()
   var valid=true
   if(!name){valid=false;error(qs('#reg-name'),'Required')}
   if(!validateEmail(email)){valid=false;error(qs('#reg-email'),'Invalid email')}
   if(pass.length<8){valid=false;error(qs('#reg-pass'),'Min 8 characters')}
   if(pass!==cpass){valid=false;error(qs('#reg-cpass'),'Passwords must match')}
   if(!phone){valid=false;error(qs('#reg-phone'),'Required')}
   if(!role){valid=false;error(qs('#reg-role'),'Select an option')}
   if(!addr){valid=false;error(qs('#reg-addr'),'Required')}
   if(valid){alert('Registration successful');f.reset()}
  })
 }
 
 /* Login form validation (client-side only) */
 function onLogin(){
  var f=qs('#login-form')
  if(!f)return
  f.addEventListener('submit',function(e){
   e.preventDefault()
   clearErrors(f)
   var email=qs('#login-email').value.trim()
   var pass=qs('#login-pass').value
   var valid=true
   if(!validateEmail(email)){valid=false;error(qs('#login-email'),'Invalid email')}
   if(pass.length<8){valid=false;error(qs('#login-pass'),'Min 8 characters')}
   if(valid){alert('Login successful');f.reset()}
  })
 }
 
 /* Contact form validation (client-side only) */
 function onContact(){
  var f=qs('#contact-form')
  if(!f)return
  f.addEventListener('submit',function(e){
   e.preventDefault()
   clearErrors(f)
   var name=qs('#contact-name').value.trim()
   var email=qs('#contact-email').value.trim()
   var subject=qs('#contact-subject').value
   var msg=qs('#contact-msg').value.trim()
   var valid=true
   if(!name){valid=false;error(qs('#contact-name'),'Required')}
   if(!validateEmail(email)){valid=false;error(qs('#contact-email'),'Invalid email')}
   if(!subject){valid=false;error(qs('#contact-subject'),'Select a subject')}
   if(!msg){valid=false;error(qs('#contact-msg'),'Required')}
   if(valid){alert('Message sent');f.reset()}
  })
 }
 
 /* Cart page: show total items (from localStorage counter) */
 function onCartPage(){
  var el=qs('#cart-total')
  if(el){el.textContent=String(getCount())}
 }
 
 /* Boot: run on every page */
 document.addEventListener('DOMContentLoaded',function(){
  updateBadges()
  bindCartButtons()
  attachShowHide()
  onRegister()
  onLogin()
  onContact()
  onCartPage()
 })
})(); 
