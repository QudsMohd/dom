// Task 14: likeButton (Medium)
// The user can like and unlike the post.
//
// - The post starts with 10 likes.
// - A click on a not liked post adds 1, the class "liked" and the text "Liked".
// - A click on a liked post removes 1, removes the class and shows "Like".
//
// Expected result:
// Click: 11 likes, red button "Liked".
// Click again: 10 likes, button "Like".

// your code
const btn = document.getElementById("like-btn");
const likes = document.getElementById("likes");

let number = 10;

btn.addEventListener("click", () => {

    if (btn.classList.contains("liked")) {

        number--;
        btn.classList.remove("liked");
        btn.textContent = "Like";

    } else {

        number++;
        btn.classList.add("liked");
        btn.textContent = "Liked";

    }

    likes.textContent = number;

});