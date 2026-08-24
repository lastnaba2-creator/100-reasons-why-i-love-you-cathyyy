const reasons = [
    "I love it when you tell me stories about your day.",
    "I love that you gave me the nickname “Cloudieee.”",
    "I love how yappy you get when you’re comfortable with me.",
    "I love your smile.",
    "I love your eyes.",
    "I love your cute voice.",
    "I love how curious you are about everything.",
    "I love how strong you are, even when things get difficult.",
    "I love how you laugh at my corny jokes.",
    "I love how you send me memes out of nowhere.",
    "I love your chikas and chismis.",
    "I love how you always find a way to make me smile.",
    "I love how excited you get when you talk about something you like.",
    "I love how you remember the little things I tell you.",
    "I love how you make even simple conversations feel special.",
    "I love how comfortable I feel when I’m talking to you.",
    "I love how you can make my bad days feel a little better.",
    "I love how you’re not afraid to be yourself around me.",
    "I love your sense of humor.",
    "I love how you make me feel appreciated.",
    "I love how you check up on me.",
    "I love how you get excited over the little things.",
    "I love how you make me feel heard.",
    "I love how you listen when I have something to say.",
    "I love your random messages.",
    "I love your random pictures.",
    "I love how you can make me laugh without even trying.",
    "I love how you get shy sometimes.",
    "I love how passionate you are about the things you care about.",
    "I love how you trust me enough to open up to me.",
    "I love how you make me feel like I matter to you.",
    "I love your kindness.",
    "I love how thoughtful you are.",
    "I love how you care about the people you love.",
    "I love how you always have something interesting to tell me.",
    "I love your little reactions.",
    "I love the way you say my name.",
    "I love how you make me look forward to talking to you.",
    "I love how talking to you never feels boring.",
    "I love how you can turn an ordinary day into a memorable one.",
    "I love how you make me feel safe being myself.",
    "I love your patience with me.",
    "I love how you understand me even when I struggle to explain myself.",
    "I love how you appreciate the little things I do for you.",
    "I love how you make me feel special without even trying.",
    "I love your cute little habits.",
    "I love how you get excited when you have something to share.",
    "I love how you can be both silly and serious.",
    "I love how genuine you are.",
    "I love how you make me want to become a better person.",
    "I love how grateful I am whenever I get to talk to you.",
    "I love how you make me smile at my phone like an idiot.",
    "I love how I can talk to you about random things.",
    "I love how you make conversations feel effortless.",
    "I love how you remember things that I sometimes forget I told you.",
    "I love how you care about how I’m doing.",
    "I love how you make me feel important.",
    "I love your little “hihi” moments.",
    "I love how you can make me laugh when I least expect it.",
    "I love how you’re always yourself with me.",
    "I love how you make me feel lucky to know you.",
    "I love your personality.",
    "I love how you express your feelings.",
    "I love how you get excited when something good happens to you.",
    "I love how you tell me about the things happening in your life.",
    "I love how you make me feel included in your world.",
    "I love how you’re willing to listen to my thoughts.",
    "I love how you make me feel understood.",
    "I love how you care even about the smallest things.",
    "I love how you can make me forget about my worries for a while.",
    "I love how you make me excited for tomorrow.",
    "I love how every conversation with you feels different.",
    "I love how you make me feel appreciated for who I am.",
    "I love how you can be so cute without realizing it.",
    "I love how your happiness makes me happy too.",
    "I love how you make me want to keep learning more about you.",
    "I love how you let me be part of your life.",
    "I love how you make me feel like I can be honest with you.",
    "I love how you make even the quiet moments feel comfortable.",
    "I love how you always give me something to smile about.",
    "I love how you make my heart feel warm.",
    "I love how you make me feel cared for.",
    "I love how you’re always capable of surprising me.",
    "I love how you make me cherish the little moments we share.",
    "I love how you make me enjoy the simplest conversations.",
    "I love how you’re someone I genuinely look forward to hearing from.",
    "I love how you make me feel comfortable enough to be goofy.",
    "I love how you make me feel valued.",
    "I love how you’re someone I can always talk to.",
    "I love how you make me appreciate the time we spend together.",
    "I love how you’ve become such a special person to me.",
    "I love how you bring happiness into my life.",
    "I love how you make me smile just by being you.",
    "I love how you inspire me to care more deeply.",
    "I love how every little thing about you makes you uniquely you.",
    "I love how you make ordinary moments feel special.",
    "I love how much I’ve learned about myself because of you.",
    "I love how you make me grateful that our paths crossed.",
    "I love you because you’re someone I genuinely want to keep choosing, caring for, and getting to know.",
    "I love you because you’re Catherine. I love you because you deserve to be loved, genuinely and wholeheartedly. You deserve to feel appreciated, cared for, and reminded that you are loved. I love you infinity and beyond, and this is not my first time saying “I love you,” neither will it be my last. I’ll keep saying it, even in the simplest moments, because I want you to know just how much you mean to me."
];


/* ================================
   GET ELEMENTS
================================ */

const typingText = document.getElementById("typingText");
const reasonsList = document.getElementById("reasonsList");

const openButton = document.getElementById("openButton");
const landingPage = document.getElementById("landingPage");
const reasonsPage = document.getElementById("reasonsPage");
const backButton = document.getElementById("backButton");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");


/* ================================
   TYPING EFFECT
================================ */

const title = "100 Reasons\nWhy I Love You";

let characterIndex = 0;

function typeTitle() {

    if (characterIndex < title.length) {

        const character = title.charAt(characterIndex);

        if (character === "\n") {
            typingText.innerHTML += "<br>";
        } else {
            typingText.textContent += character;
        }

        characterIndex++;

        setTimeout(typeTitle, 75);
    }
}


/* START TYPING */

window.addEventListener("load", () => {

    setTimeout(() => {

        typeTitle();

    }, 500);

});


/* ================================
   CREATE ALL 100 REASONS
================================ */

reasons.forEach((text, index) => {

    const reason = document.createElement("div");

    reason.className = "reason";

    if (index === 99) {
        reason.classList.add("reason-100");
    }

    reason.style.animationDelay =
        `${Math.min(index * 0.035, 2.5)}s`;

    reason.innerHTML = `
        <div class="reason-number">
            ${index + 1}
        </div>

        <p class="reason-text">
            ${text}
        </p>
    `;

    reasonsList.appendChild(reason);

});


/* ================================
   OPEN ENVELOPE
================================ */

if (openButton) {

    openButton.addEventListener("click", () => {

        landingPage.style.opacity = "0";

        landingPage.style.transform = "scale(1.03)";

        setTimeout(() => {

            landingPage.style.display = "none";

            reasonsPage.classList.add("active");

            window.scrollTo({
                top: 0,
                behavior: "auto"
            });

        }, 800);

    });

}


/* ================================
   BACK TO FIRST PAGE
================================ */

if (backButton) {

    backButton.addEventListener("click", () => {

        reasonsPage.classList.remove("active");

        landingPage.style.display = "block";

        landingPage.style.opacity = "0";

        landingPage.style.transform = "scale(1.03)";

        window.scrollTo({
            top: 0,
            behavior: "auto"
        });

        setTimeout(() => {

            landingPage.style.opacity = "1";

            landingPage.style.transform = "scale(1)";

        }, 30);

    });

}


/* ================================
   MUSIC PLAYER
================================ */

if (backgroundMusic && musicButton) {

    musicButton.addEventListener("click", async () => {

        const musicText =
            musicButton.querySelector(".music-text");

        const musicIcon =
            musicButton.querySelector(".music-icon");


        /* IF MUSIC IS PAUSED -> PLAY */

        if (backgroundMusic.paused) {

            try {

                await backgroundMusic.play();

                musicButton.classList.add("playing");

                if (musicText) {
                    musicText.textContent =
                        "PAUSE OUR SONG";
                }

                if (musicIcon) {
                    musicIcon.textContent = "♫";
                }

            } catch (error) {

                console.error(
                    "Could not play the music:",
                    error
                );

                alert(
                    "Bruh 😭 the song could not play. Make sure song.mp3 is in the same folder as index.html!"
                );

            }

        }


        /* IF MUSIC IS PLAYING -> PAUSE */

        else {

            backgroundMusic.pause();

            musicButton.classList.remove("playing");

            if (musicText) {
                musicText.textContent =
                    "PLAY OUR SONG";
            }

            if (musicIcon) {
                musicIcon.textContent = "♫";
            }

        }

    });


    /* WHEN MUSIC ACTUALLY STARTS */

    backgroundMusic.addEventListener("play", () => {

        const musicText =
            musicButton.querySelector(".music-text");

        musicButton.classList.add("playing");

        if (musicText) {
            musicText.textContent =
                "PAUSE OUR SONG";
        }

    });


    /* WHEN MUSIC PAUSES */

    backgroundMusic.addEventListener("pause", () => {

        const musicText =
            musicButton.querySelector(".music-text");

        musicButton.classList.remove("playing");

        if (musicText) {
            musicText.textContent =
                "PLAY OUR SONG";
        }

    });


    /* IF SONG HAS AN ERROR */

    backgroundMusic.addEventListener("error", () => {

        console.error(
            "SONG ERROR: song.mp3 was not found or cannot be played."
        );

    });

}