(function () {
  var session = null;
  try {
    session = JSON.parse(localStorage.getItem("shark_foods_session"));
  } catch (e) {
    session = null;
  }

  if (!session) {
    var currentPage = window.location.pathname.split("/").pop() || "index.html";
    var redirectTarget = currentPage + window.location.search;
    window.location.replace("login.html?redirect=" + encodeURIComponent(redirectTarget));
  }
})();