$( document ).ready(function() {
    $.get("about_me.txt", function(text) {

    const paragraphs = text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map(p => `<p>${$("<div>").text(p).html()}</p>`);

    $("#about-me").html(paragraphs.join(""));
    });

    if ($('.active-page').attr('id') == "portfolio") {
        load_portfolio()
    }
});

function set_page(page, btn) {
    $('.banner-button.selected').removeClass("selected")
    console.log(btn)
    $(btn).addClass("selected")
    $(".active-page").removeClass("active-page")
    $(`#${page}`).addClass("active-page")
}

function load_portfolio() {
    $.get("show-cases.json", function(data) {
        $.each(data.show_cases, function (key, obj) { 
            var show_case_container = $(`
                <div class="show-case-container">
                    <span class="show-case-element script-title">${obj.title}</span>
                    <span class="show-case-element script-description">${obj.description}</span>
                </div>
            `)
            $.each(obj.media, function (media_key, media_src) { 
                if (media_src.includes("mp4")) {
                    show_case_container.append(`
                        <video class="show-case-element show-case-media" autoplay loop muted playsinline>
                            <source src="${media_src}" type="video/mp4">
                        </video>
                    `)
                }
            });

            $("#portfolio").append(show_case_container)
            

        });
    })
}