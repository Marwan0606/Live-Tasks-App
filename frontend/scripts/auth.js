document.querySelector('.js-create-btn').addEventListener('click', async()=>{
  let workspaceName = document.querySelector('.js-workspace-name').value
  let userName = document.querySelector('.js-userName').value
  let email = document.querySelector('.js-userEmail').value

  let response = await axios.post(`/api/v1/workspace`, {workspaceName, workspaceEmail: email})

  let teamId = response.data.work._id
  console.log(teamId)

  localStorage.setItem('key', teamId)

  window.location.href = '/home.html'
})



document.querySelector('.js-enter').addEventListener('click', async ()=>{
  let teamId = document.querySelector('.js-workspace-key-input').value

  try {
    let response = await axios.get(`/api/v1/workspace/${teamId}`)
    console.log(response)
    localStorage.setItem('key', teamId)

    let work = response.data.work
    console.log(work)

    if (!work || work.length === 0) {
      console.log('Workspace Not Found');
      return;
    }

    window.location.href = '/home.html'

    
    
  } catch (error) {
    console.log(error)
    console.log('Workspace Not Found')
  }

})