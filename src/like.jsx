import React from 'react'

function like() {
  let [likes, setLike] = useState(0);
  let [disLiskes, setDislike] = useState(0);
  return (
    <>
    <h1>Likes {likes}</h1>
    <h1>DisLiks {disLiskes}</h1>
    <button onClick={() => setLike(likes+1) }>Like</button>
    <br /> <br />
    <button onClick={() => setDislike(disLiskes+1)}>dislikes</button>
    </>
  )
}
export default like
