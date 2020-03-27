export async function postMessage(name, email, message, attachment, system, confirmation) {
  let response = await fetch("http://localhost:3000", createRequest(name, email, message, attachment, system, confirmation))
  let answer = await response.json()
  return answer
}


const createRequest = (name, email, message, attachment, system, confirmation) => {
  return {
    method: "POST", // *GET, POST, PUT, DELETE, etc.
    mode: "cors", // no-cors, *cors, same-origin
    cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
    headers: {
      "Content-Type": "application/json",
    },
    referrerPolicy: "no-referrer",
    body: JSON.stringify({
      name: name,
      email: email,
      message: message,
      attachment: attachment,
      meta: system,
      confirmation: confirmation,
    }), // body data type must match "Content-Type" header
  }
}