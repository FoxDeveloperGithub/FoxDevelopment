$( document ).ready(function() {
    $.get("about_me.txt", function(text) {

    const paragraphs = text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map(p => `<p>${$("<div>").text(p).html()}</p>`);

    $("#about-me").html(paragraphs.join(""));
    });
});

function set_page(page, btn) {
    $('.banner-button.selected').removeClass("selected")
    console.log(btn)
    $(btn).addClass("selected")
    $(".active-page").removeClass("active-page")
    $(`#${page}`).addClass("active-page")
}