function setInvalid(input, msg){
  input.setCustomValidity(msg||'')
}

function clearInvalid(input){
  input.setCustomValidity('')
}

function validateEmail(v){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

function validateForm(form){
  let ok = true
  const inputs = Array.from(form.querySelectorAll('input'))
  inputs.forEach(input => {
    clearInvalid(input)
    const name = input.name
    const val = (input.type === 'file') ? input.files[0] : input.value
    if (input.required && (val === undefined || val === null || String(val).trim() === '')){
      setInvalid(input, 'Campo obrigatório')
      ok = false
      return
    }
    if (name === 'username'){
      const s = String(val||'')
      if (s.length < 5 || s.length > 32){
        setInvalid(input, 'Usuário deve ter entre 5 e 32 caracteres')
        ok = false
      }
    }
    if (name === 'password'){
      const s = String(val||'')
      if (s.length < 8 || s.length > 32){
        setInvalid(input, 'Senha deve ter entre 8 e 32 caracteres')
        ok = false
      }
    }
    if (name === 'confirm_password'){
      const s = String(val||'')
      const p = form.querySelector('input[name="password"]')
      if (p && s !== p.value){
        setInvalid(input, 'Confirmação deve ser igual à senha')
        ok = false
      }
    }
    if (input.type === 'email'){
      const s = String(val||'')
      if (!validateEmail(s)){
        setInvalid(input, 'Email inválido')
        ok = false
      }
    }
    if (input.type === 'file' && input.required){
      const f = input.files[0]
      if (!f || !(f.type||'').startsWith('image/')){
        setInvalid(input, 'Selecione uma imagem válida')
        ok = false
      }
    }
  })
  return ok
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[novalidate]').forEach(form => {
    form.addEventListener('submit', (e) => {
      const ok = validateForm(form)
      if (!ok){
        e.preventDefault()
        form.reportValidity()
      }
    })
    form.querySelectorAll('input').forEach(input => {
      input.addEventListener('input', () => {
        clearInvalid(input)
      })
    })
  })
})
