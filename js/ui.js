export function displayUser(user){
    const card=document.querySelector("#usercard")
    card.innerHTML=`  <img src="${user.avatar_url}" alt="user img" width='150'/>
        <h2>${user.name}</h2>
        <p>${user.bio?? "Bio unvailable"}</p>
        <p>${user.location??"unknown"}</p>
        <p>${user.public_repos}</p>
        <p>${user.followers}</p>
        <a href="${user.html_url}" rel="noopener noreffer" target="_blank">visit profile</a>`
}