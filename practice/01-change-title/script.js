// Task 1: changeTitle (Easy)
// Change the heading and the paragraph on the page.
//
// - Select the heading by its id "title" with getElementById.
// - Select the paragraph by its id "subtitle".
// - Change both texts with textContent.
//
// Expected result:
// The heading shows "Summer Sale".
// The paragraph shows "Everything is cheaper this week".

// your code
const haedd = document.getElementById("title");
haedd.textContent = 'Summer Sale';
const subb = document.getElementById('subtitle');
subb.textContent = 'Everything is cheaper this week';
