
// ==========================================
// GERONIMO STILTON — INTERACTIVE PORTFOLIO
// ==========================================


// ==========================================
// 1. ELEMENTS AND VARIABLES
// ==========================================

const geronimo = document.querySelector("#geronimo");
const newspaperGeronimo = document.querySelector("#newspaperGeronimo");
const officeGeronimo = document.querySelector("#officeGeronimo");

const portraitFrame = document.querySelector("#portraitFrame");
const speechCloud = document.querySelector("#speechCloud");
const welcome = document.querySelector(".welcome-text");

const introSound = document.querySelector("#introSound");
const footsteps = document.querySelector("#footstepSound");

const enterButton = document.querySelector("#enterButton");
const soundToggle = document.querySelector("#soundToggle");

const officeWelcome = document.querySelector("#officeWelcome");
const dismissWelcome = document.querySelector("#dismissWelcome");
const exploreHint = document.querySelector("#exploreHint");

const officeHotspots = document.querySelectorAll(".office-hotspot");

const portfolioOverlay = document.querySelector("#portfolioOverlay");
const portfolioPanel = document.querySelector("#portfolioPanel");
const portfolioContent = document.querySelector("#portfolioContent");

const closePortfolio = document.querySelector("#closePortfolio");
const previousPage = document.querySelector("#previousPage");
const nextPage = document.querySelector("#nextPage");
const pageNumber = document.querySelector("#pageNumber");

let soundEnabled = true;
let introPlayed = false;
let newspaperActivated = false;
let officeActivated = false;

let activeSection = null;
let currentPage = 0;
let lastHotspot = null;

let portfolioAnimating = false;
let portfolioClosing = false;

let immersiveDetailOpen = false;
let closeImmersiveDetail = null;


// ==========================================
// 2. ORIGINAL NEWSPAPER OPENING
// ==========================================

window.addEventListener("load", () => {

    portraitFrame.addEventListener("click", () => {

        if (newspaperActivated) return;

        newspaperActivated = true;

        const portraitRect =
            newspaperGeronimo.getBoundingClientRect();

        const imageRatio =
            newspaperGeronimo.naturalWidth /
            newspaperGeronimo.naturalHeight;

        const portraitWidth = Math.min(
            portraitRect.width,
            portraitRect.height * imageRatio
        );

        const portraitHeight =
            portraitWidth / imageRatio;

        const animatedGeronimo =
            newspaperGeronimo.cloneNode(true);

        animatedGeronimo.removeAttribute("id");

        document.body.appendChild(animatedGeronimo);

        gsap.set(animatedGeronimo, {

            position: "fixed",

            left:
                portraitRect.left +
                (portraitRect.width - portraitWidth) / 2,

            top:
                portraitRect.top +
                (portraitRect.height - portraitHeight) / 2,

            width: portraitWidth,
            height: portraitHeight,

            objectFit: "contain",

            x: 0,
            y: 0,
            xPercent: 0,
            yPercent: 0,

            scale: 1,

            transformOrigin: "center center",

            filter:
                "sepia(0.85) saturate(0.45) contrast(0.95)",

            opacity: 0,
            zIndex: 40,

            pointerEvents: "none"

        });

        gsap.set(geronimo, {

            scale: 1,
            opacity: 0

        });

        const cityRect =
            geronimo.getBoundingClientRect();

        const introTimeline = gsap.timeline();

        const cloudOpacity =
            getComputedStyle(speechCloud).opacity;

        speechCloud.style.animation = "none";
        speechCloud.style.opacity = cloudOpacity;


        // Speech cloud disappears

        introTimeline.to(speechCloud, {

            opacity: 0,
            duration: 0.4,
            ease: "power2.out",

            onComplete: () => {

                portraitFrame.classList.add("activated");

            }

        });


        // Geronimo emerges from the newspaper

        introTimeline.set(animatedGeronimo, {

            opacity: 1

        });

        introTimeline.set(newspaperGeronimo, {

            opacity: 0

        });


        // Sepia gradually changes into colour

        introTimeline.to(animatedGeronimo, {

            filter:
                "sepia(0) saturate(0.85) contrast(1) brightness(0.97)",

            duration: 1.5,
            ease: "sine.inOut"

        });

        introTimeline.to({}, {

            duration: 0.7

        });

        introTimeline.addLabel("emerge");


        // Newspaper zooms away

        introTimeline.to(animatedGeronimo, {

            left: cityRect.left,
            top: cityRect.top,

            width: cityRect.width,
            height: cityRect.height,

            scale: 3.5,

            duration: 1.5,
            ease: "power2.inOut"

        }, "emerge");

        introTimeline.to("#newspaperIntro", {

            scale: 1.6,
            rotation: -3,
            opacity: 0,

            duration: 1.5,
            ease: "power2.inOut"

        }, "emerge");

        introTimeline.set("#newspaperIntro", {

            visibility: "hidden"

        });


        // Geronimo zooms out

        introTimeline.to(animatedGeronimo, {

            scale: 1,

            duration: 3,
            ease: "power3.out"

        });

        introTimeline.set(geronimo, {

            scale: 1,
            opacity: 1

        });

        introTimeline.add(() => {

            animatedGeronimo.remove();

        });


        // Welcome banner unfolds

        introTimeline.to(welcome, {

            opacity: 1,
            duration: 0.5,
            ease: "power2.out"

        });

        introTimeline.to(".paper-banner", {

            scale: 0.35,
            rotation: -10,

            skewX: 8,
            skewY: -5,

            duration: 0.3,
            ease: "power2.inOut"

        });

        introTimeline.to(".paper-banner", {

            scale: 1.05,
            rotation: 3,

            skewX: -3,
            skewY: 2,

            borderRadius: "12% 8% 10% 6%",

            filter: "blur(0px)",
            opacity: 1,

            duration: 1.1,
            ease: "power3.out",



        });

        introTimeline.to(".paper-banner", {

            scale: 1,
            rotation: 0,

            skewX: 0,
            skewY: 0,

            borderRadius: "0%",

            duration: 0.7,
            ease: "elastic.out(1, 0.6)"

        });

    });

});


// ==========================================
// 3. NEW STORYBOOK PAGE-TURN TRANSITION
// ==========================================


// ==========================================
// 3. CINEMATIC STORYBOOK PAGE TURN
// ==========================================

enterButton.addEventListener("click", () => {

    if (introPlayed) return;

    introPlayed = true;

    const cityScene =
        document.querySelector("#intro");

    const officeScene =
        document.querySelector("#office");

    const W = window.innerWidth;
    const H = window.innerHeight;

    const bookScale = 0.73;


    // ======================================
    // CREATE STORYBOOK BACKGROUND
    // ======================================

    const stage = document.createElement("div");

    stage.className = "storybook-stage";

    document.body.appendChild(stage);


    // Create page-edge highlight

    const pageEdge = document.createElement("div");

    pageEdge.className = "storybook-edge";

    cityScene.appendChild(pageEdge);


    // ======================================
    // PREPARE THE OFFICE
    // ======================================

    gsap.set(officeScene, {

        visibility: "visible",
        opacity: 0,

        scale: bookScale,

        transformOrigin: "center center",

        zIndex: 10,

        borderRadius: "8px",

        boxShadow: "0 25px 60px rgba(0,0,0,0.5)"

    });


    // Geronimo stands beside his desk

    gsap.set(officeGeronimo, {

        opacity: 1,

        x: W * 0.42,
        y: H * 0.08,

        scale: 1.2,
        rotation: 0

    });


    // Prepare city scene

    gsap.set(cityScene, {

        position: "relative",

        zIndex: 30,

        scale: 1,

        rotationY: 0,

        transformOrigin: "center center",

        transformPerspective: 1800

    });


    const pageTurn = gsap.timeline({

        onComplete: () => {

            pageEdge.remove();

            stage.remove();

            gsap.set(officeScene, {

                clearProps:
                    "transform,borderRadius,boxShadow"

            });

            activateOffice();

        }

    });


    // ======================================
    // STAGE 1 — WELCOME BANNER FADES
    // ======================================

    pageTurn.to(".paper-banner", {

        opacity: 0,

        duration: 0.35,

        ease: "power2.out"

    });


    // ======================================
    // STAGE 2 — SCREEN SHRINKS
    // ======================================

    pageTurn.to(cityScene, {

        scale: bookScale,

        borderRadius: "8px",

        boxShadow: "0 25px 60px rgba(0,0,0,0.5)",

        duration: 0.85,

        ease: "power3.inOut"

    });


    // Brief pause

    pageTurn.to({}, {

        duration: 0.25

    });


    // Reveal the office underneath

    pageTurn.set(officeScene, {

        opacity: 1

    });


    // Change the page pivot without
    // shifting the shrunken scene

    pageTurn.set(cityScene, {

        transformOrigin: "left center",

        x: W * (1 - bookScale) / 2

    });


    // ======================================
    // STAGE 3 — TURN THE STORYBOOK PAGE
    // ======================================

    pageTurn.addLabel("flip");

    pageTurn.call(() => {

        playSoundEffect(pageTurnSFX);

    }, [], "flip");


    // Light along the turning page

    pageTurn.to(pageEdge, {

        opacity: 0.8,

        duration: 0.7

    }, "flip");


    // Smooth page rotation

    pageTurn.to(cityScene, {

        rotationY: -105,

        duration: 1.45,

        ease: "power2.inOut"

    }, "flip");


    // Hide the old page

    pageTurn.set(cityScene, {

        opacity: 0,

        visibility: "hidden",

        pointerEvents: "none"

    });


    // Brief pause on the office page

    pageTurn.to({}, {

        duration: 0.2

    });


    // ======================================
    // STAGE 4 — OFFICE EXPANDS
    // ======================================

    pageTurn.to(officeScene, {

        scale: 1,

        borderRadius: "0px",

        boxShadow: "0 0 0 rgba(0,0,0,0)",

        duration: 0.95,

        ease: "power3.inOut"

    });

});


// ==========================================
// 4. SOUND TOGGLE
// ==========================================

soundToggle.addEventListener("click", () => {

    soundEnabled = !soundEnabled;

    if (!soundEnabled) {

        introSound?.pause();
        footsteps?.pause();

        soundToggle.textContent = "🔇 Sound Off";

    } else {

        soundToggle.textContent = "🔊 Sound On";

    }

});


// ==========================================
// 5. OFFICE WELCOME AND HOTSPOTS
// ==========================================

function activateOffice() {

    if (officeActivated) return;

    officeActivated = true;

    gsap.to(officeWelcome, {

        visibility: "visible",
        opacity: 1,

        y: -8,

        duration: 0.8,
        ease: "power2.out"

    });

}


dismissWelcome.addEventListener("click", () => {

    dismissWelcome.disabled = true;

    gsap.to(officeWelcome, {

        opacity: 0,
        y: -20,

        duration: 0.5,

        onComplete: () => {

            officeWelcome.style.visibility = "hidden";

            enableOfficeObjects();

        }

    });

});


function enableOfficeObjects() {

    officeHotspots.forEach(object => {

        object.classList.add("ready");

    });

    gsap.to(exploreHint, {

        visibility: "visible",
        opacity: 1,

        duration: 0.6

    });

    gsap.to(exploreHint, {

        opacity: 0,

        duration: 0.6,
        delay: 5,

        onComplete: () => {

            exploreHint.style.visibility = "hidden";

        }

    });

}


// ==========================================
// 6. PORTFOLIO SECTION INFORMATION
// ==========================================

const portfolioData = {

    profile: {

        title: "Behind the Headlines",

        kicker: "Personal Records • G. Stilton",

        subtitle: "The mouse beyond the printed page.",

        theme: "profile-theme"

    },

    books: {

        title: "The Literary Universe",

        kicker: "The Rodent's Gazette • Literary Archives",

        subtitle: "More than one mouse. More than one world.",

        theme: "books-theme"

    },

    adventures: {

        title: "Beyond Mouse Island",

        kicker: "Expedition Records • Field Notes",

        subtitle: "Places I never intended to visit.",

        theme: "adventures-theme"

    },

    secrets: {

        title: "The Stilton Secrets",

        kicker: "Confidential • Personal Treasures",

        subtitle: "Some treasures cannot be measured in gold.",

        theme: "secrets-theme"

    }

};


// ==========================================
// 7. PERSONAL JOURNAL CONTENT
// ==========================================

const journalPages = [

    `
    <div class="book-spread journal-spread">

        <div class="book-leaf">

            <p class="journal-date">
                Personal Identification Record
            </p>

            <img
                class="journal-portrait"
                src="./assets/characters/geronimo.png"
                alt="Geronimo Stilton"
            >

            <div class="journal-details">

                <strong>Name:</strong> Geronimo Stilton<br>

                <strong>Residence:</strong> New Mouse City<br>

                <strong>Occupation:</strong>
                Newspaper editor and author<br>

                <strong>Publication:</strong>
                The Rodent's Gazette

            </div>

            <p class="journal-signature">
                G. Stilton
            </p>

        </div>

        <div class="book-leaf">

            <h2 class="content-heading">
                A Mouse of Many Contradictions
            </h2>

            <div class="journal-entry">

                I have always preferred a peaceful evening
                with a good book to an unpredictable
                adventure. Unfortunately, my family
                rarely shares that preference.

            </div>

            <div class="journal-entry">

                <h3>My Personality</h3>

                I am cautious, curious, hardworking
                and rather easily frightened.
                Nevertheless, my curiosity often
                leads me beyond the familiar streets
                of New Mouse City.

            </div>

            <div class="journal-entry">

                <h3>My Favourite Things</h3>

                Reading, writing, collecting stories,
                enjoying good cheese and spending
                quiet moments with my family.

            </div>

            <div class="green-cloud">

                Even the smallest mouse can have
                an extraordinary story.

            </div>

        </div>

    </div>
    `,

    `
    <div class="book-spread journal-spread">

        <div class="book-leaf">

            <p class="journal-date">
                Professional and Academic Records
            </p>

            <h2 class="content-heading">
                Life at the Gazette
            </h2>

            <div class="journal-entry">

                <h3>My Academic Background</h3>

                My character biography describes
                studies in Mouse Literature and
                Neo-Ratonic Comparative Philosophy.

            </div>

            <div class="journal-entry">

                <h3>My Profession</h3>

                As the editor of The Rodent's Gazette,
                I oversee the newspaper's stories,
                editorial decisions and publication.

            </div>

            <div class="journal-entry">

                Journalism has taught me that
                every ordinary event may contain
                an extraordinary story.

            </div>

        </div>

        <div class="book-leaf">

            <h2 class="content-heading">
                Beyond the Newsroom
            </h2>

            <div class="journal-entry">

                <h3>Writing and Publishing</h3>

                My adventures become stories that
                introduce readers to distant places,
                unusual mysteries and unforgettable
                companions.

            </div>

            <div class="journal-entry">

                <h3>Professional Responsibilities</h3>

                Investigating stories, communicating
                clearly, meeting deadlines and
                maintaining the reputation of
                the newspaper.

            </div>

            <div class="journal-entry">

                <h3>My Greatest Achievement</h3>

                Turning unexpected experiences
                into stories that encourage
                curiosity, imagination and reading.

            </div>

            <div class="green-cloud">

                There is always another story
                waiting to be discovered.

            </div>

        </div>

    </div>
    `,

    `
    <div class="book-spread journal-spread">

        <div class="book-leaf">

            <p class="journal-date">
                Private Reflections
            </p>

            <h2 class="content-heading">
                Courage and Curiosity
            </h2>

            <div class="journal-entry">

                <h3>My Greatest Fears</h3>

                Heights, dangerous journeys and
                situations that refuse to follow
                a carefully organised plan.

            </div>

            <div class="journal-entry">

                <h3>My Philosophy</h3>

                Courage does not require the
                absence of fear. Sometimes it
                simply means continuing despite it.

            </div>

            <div class="journal-entry">

                I have learned that friendship
                and kindness are often more
                valuable than fame or treasure.

            </div>

        </div>

        <div class="book-leaf">

            <h2 class="content-heading">
                Notes to Myself
            </h2>

            <div class="journal-entry">

                Never underestimate an unexpected
                invitation.

            </div>

            <div class="journal-entry">

                Listen carefully. Every mouse
                has a story worth hearing.

            </div>

            <div class="journal-entry">

                Remember that an adventure
                does not have to begin with bravery.
                Sometimes it begins with curiosity.

            </div>

            <div class="green-cloud">

                The best adventures are the ones
                that teach us something about ourselves.

            </div>

            <p class="journal-signature">
                G. Stilton
            </p>

        </div>

    </div>
    `

];


// ==========================================
// 8. LITERARY COLLECTION
// ==========================================

const illustratedBooks = [

    {

        title: "Lost Treasure of the Emerald Eye",

        image: "emerald-eye.jpg",

        series: "Geronimo Stilton • Original Series",

        genre: "Mystery and Adventure",

        description:
            "A mysterious treasure map leads Geronimo and his family on an expedition to a distant island. What begins as a search for treasure becomes an unpredictable adventure filled with danger, discovery and teamwork."

    },

    {

        title: "The Curse of the Cheese Pyramid",

        image: "cheese-pyramid.jpg",

        series: "Geronimo Stilton • Original Series",

        genre: "Travel and Mystery",

        description:
            "Geronimo travels to Egypt, where ancient pyramids, unusual discoveries and an unexpected assignment take him far beyond his comfortable newspaper office."

    },

    {

        title: "The Kingdom of Fantasy",

        image: "kingdom-fantasy.jpg",

        series: "The Kingdom of Fantasy",

        genre: "Fantasy and Imagination",

        description:
            "Geronimo enters an enchanted world filled with magical creatures, mysterious kingdoms and extraordinary challenges. His familiar world of journalism gives way to a realm of imagination."

    },

    {

        title: "The Journey Through Time",

        image: "journey-time.jpg",

        series: "Journey Through Time",

        genre: "History and Time Travel",

        description:
            "An extraordinary journey through different historical periods allows Geronimo to encounter ancient civilisations and remarkable moments from the past."

    },

    {

        title: "Spacemice",

        image: "spacemice.jpg",

        series: "Geronimo Stilton • Spacemice",

        genre: "Science Fiction",

        description:
            "Geronimo Stiltonix, a futuristic counterpart of Geronimo, explores outer space aboard a spaceship. The series introduces alien worlds, unusual technology and intergalactic adventures."

    },

    {

        title: "Cavemice",

        image: "cavemice.jpg",

        series: "Geronimo Stilton • Cavemice",

        genre: "Prehistoric Adventure",

        description:
            "Meet Geronimo Stiltonoot, a prehistoric counterpart of Geronimo living in a world of dinosaurs, stone-age inventions and hilariously unpredictable discoveries."

    },

    {

        title: "Micekings",

        image: "micekings.jpg",

        series: "Geronimo Stilton • Micekings",

        genre: "Viking-Inspired Fantasy",

        description:
            "Geronimo Stiltonord inhabits a Viking-inspired world of dragons, legendary quests and adventurous companions. His cautious personality contrasts with the adventurous culture surrounding him."

    },

    {

        title: "Around the World in Eighty Days",

        image: "classic-tales.jpg",

        series: "Geronimo Stilton • Classic Tales",

        genre: "Classic Literature",

        description:
            "A mouse-themed retelling of Jules Verne's classic novel, introducing young readers to an extraordinary race around the world through humour, colourful illustrations and accessible storytelling."

    }

];


// ==========================================
// 9. EXPEDITION MAP CONTENT
// ==========================================

const expeditionLocations = [

    {

        name: "Mouse Island",

        x: 15,
        y: 75,

        description:
            "My home and the starting point of countless adventures. New Mouse City is where I work, write and occasionally attempt to enjoy a peaceful afternoon."

    },

    {

        name: "Emerald Eye",

        x: 37,
        y: 47,

        description:
            "A mysterious island expedition inspired by an old treasure map. What appeared to be a simple search soon became an unforgettable family adventure."

    },

    {

        name: "Across Time",

        x: 62,
        y: 72,

        description:
            "Travelling through different historical periods introduced me to ancient civilisations and extraordinary discoveries beyond my own lifetime."

    },

    {

        name: "Kingdom of Fantasy",

        x: 83,
        y: 42,

        description:
            "An enchanted realm where magical creatures, extraordinary kingdoms and unexpected responsibilities challenged everything I thought I knew."

    }

];


// ==========================================
// 10. PERSONAL MEMORIES
// ==========================================

const personalMemories = [

    {

        name: "Thea Stilton",

        image: "thea.png",

        relationship: "My Fearless Sister",

        tilt: -8,

        description:
            "Thea is adventurous, confident and remarkably independent. As a journalist and special correspondent, she embraces the excitement that I usually try to avoid. Her enthusiasm has led me into countless unexpected situations, but her courage and determination are qualities I deeply admire."

    },

    {

        name: "Benjamin Stilton",

        image: "benjamin.png",

        relationship: "My Beloved Nephew",

        tilt: 5,

        description:
            "Benjamin is curious, kind and enthusiastic about discovering the world. His optimism often reminds me to appreciate the little things in life. Spending time with him is one of my greatest joys, and his encouragement frequently helps me overcome my fears."

    },

    {

        name: "Trap Stilton",

        image: "trap.png",

        relationship: "My Mischievous Cousin",

        tilt: -5,

        description:
            "Trap possesses an extraordinary talent for practical jokes, unexpected schemes and getting me into trouble. Although his behaviour occasionally tests my patience, his humour and resourcefulness make him an unforgettable companion."

    },

    {

        name: "Creepella von Cacklefur",

        image: "creepella.png",

        relationship: "My Mysterious Friend",

        tilt: 7,

        description:
            "Creepella is fascinated by mysteries, unusual creatures and everything wonderfully spooky. Her confidence in the face of frightening situations is quite different from my own nervous nature. She reminds me that unfamiliar things are not always as frightening as they first appear."

    },

    {

        name: "Sally Ratmousen",

        image: "sally.png",

        relationship: "My Professional Rival",

        tilt: -6,

        description:
            "Sally is the ambitious editor of The Daily Rat, a rival newspaper. Her competitive nature frequently places us on opposing sides of a story. Our rivalry reminds me of the importance of responsible journalism and maintaining integrity under pressure."

    }

];


// ==========================================
// 11. CONFIDENTIAL LETTERS
// ==========================================

const confidentialLetters = [

    {

        title: "The Real Creator",

        content:
            "Behind the fictional identity of Geronimo Stilton is Italian author Elisabetta Dami. Her stories combine humour, adventure and accessible storytelling to encourage children to discover the pleasure of reading."

    },

    {

        title: "A Cheesy Surname",

        content:
            "The surname Stilton shares its name with a famous English cheese. It is a playful detail that fits perfectly into a fictional world inhabited by mice, where cheese-inspired expressions and names are part of everyday life."

    },

    {

        title: "Beyond the Books",

        content:
            "The Geronimo Stilton universe extends beyond the original adventure novels. It includes animated television adaptations, graphic novels, fantasy adventures, historical journeys and spin-off series featuring alternative versions of familiar characters."

    },

    {

        title: "The Art of Storytelling",

        content:
            "One distinctive feature of the Geronimo Stilton books is their expressive typography. Words change size, shape, colour and orientation to communicate emotion, movement and sound. The illustrations and playful layouts make the reading experience feel like an adventure in itself."

    }

];


// ==========================================
// 12. SECTION RENDERING
// ==========================================

function getPageCount() {

    if (activeSection === "profile") {

        return journalPages.length;

    }

    if (activeSection === "books") {

        return illustratedBooks.length;

    }

    if (activeSection === "secrets") {

        return 2;

    }

    return 1;

}


function createSectionHeading(section) {

    return `

        <div class="section-kicker">

            ${section.kicker}

        </div>

        <h1 class="section-title">

            ${section.title}

        </h1>

        <p class="section-subtitle">

            ${section.subtitle}

        </p>

        <hr class="section-divider">

    `;

}


// ==========================================
// 13. LITERATURE BOOK RENDERING
// ==========================================

function renderIllustratedBook() {

    const book = illustratedBooks[currentPage];

    return `

        <div class="book-spread">

            <div class="book-leaf">

                <img
                    class="book-cover-image"
                    src="./assets/books/${book.image}"
                    alt="${book.title} book cover"
                >

                <p class="book-number">

                    Book No. ${currentPage + 1}

                </p>

            </div>

            <div class="book-leaf book-description">

                <p class="book-series">

                    ${book.series}

                </p>

                <h2>${book.title}</h2>

                <hr class="section-divider">

                <p>${book.description}</p>

                <div class="green-cloud">

                    ${book.genre}

                </div>

            </div>

        </div>

    `;

}


// ==========================================
// 14. EXPEDITION MAP RENDERING
// ==========================================

function renderExpeditionMap() {

    const pins = expeditionLocations.map(

        (location, index) => `

            <div
                class="map-location"
                style="
                    left: ${location.x}%;
                    top: ${location.y}%;
                "
            >

                <div
                    class="green-cloud expedition-cloud"
                    id="expeditionCloud${index}"
                >

                    <strong>${location.name}</strong>

                    ${location.description}

                </div>

                <button
                    class="map-pin"
                    data-location="${index}"
                    aria-label="${location.name}"
                    aria-expanded="false"
                ></button>

                <span class="green-cloud map-location-name">

                    ${location.name}

                </span>

            </div>

        `

    ).join("");

    return `

        <div class="scroll-wrapper">

            <div class="expedition-map">

                <svg
                    class="map-trail"
                    viewBox="0 0 1000 1000"
                    preserveAspectRatio="none"
                >

                    <path
                        d="M150 750
                           Q230 400 370 470
                           T620 720
                           Q750 650 830 420"
                        fill="none"
                        stroke="#87532f"
                        stroke-width="5"
                        stroke-dasharray="12 15"
                        vector-effect="non-scaling-stroke"
                    />

                </svg>

                ${pins}

            </div>

            <div class="scroll-roller scroll-roller-left">
            </div>

            <div class="scroll-roller scroll-roller-right">
            </div>

        </div>

        <div class="green-cloud map-instruction">

            Follow the golden pins to discover
            my expedition records.

        </div>

        <p class="portfolio-note">

            An imaginative expedition trail rather
            than a geographical or chronological map.

        </p>

    `;

}


// ==========================================
// 15. MEMORY BOARD RENDERING
// ==========================================

function renderMemoryBoard() {

    const photographs = personalMemories.map(

        (memory, index) => `

            <button
                class="memory-photo"
                data-memory="${index}"
                style="--tilt: ${memory.tilt}deg"
            >

                <img
                    src="./assets/memories/${memory.image}"
                    alt="${memory.name}"
                >

                <span>${memory.name}</span>

            </button>

        `

    ).join("");

    return `

        <div class="memory-board">

            ${photographs}

        </div>

        <div class="green-cloud memory-description">

            Every photograph holds a story.
            Select one to discover the memory behind it.

        </div>

    `;

}


// ==========================================
// 16. SECRET ENVELOPE RENDERING
// ==========================================

function renderSecretLetters() {

    const envelopes = confidentialLetters.map(

        (letter, index) => `

            <button
                class="secret-envelope"
                data-letter="${index}"
            >

                <span class="wax-seal">G</span>

                <span class="envelope-label">

                    ${letter.title}

                </span>

            </button>

        `

    ).join("");

    return `

        <div class="green-cloud">

            A few confidential records
            from the Stilton archives.

        </div>

        <div class="letter-collection">

            ${envelopes}

        </div>

        <div class="green-cloud memory-description">

            Select an envelope to break its seal
            and discover the letter inside.

        </div>

    `;

}


// ==========================================
// 17. RENDER CURRENT PORTFOLIO PAGE
// ==========================================

function renderPortfolioPage() {

    const section = portfolioData[activeSection];

    let content = "";

    if (activeSection === "profile") {

        content = journalPages[currentPage];

    }

    else if (activeSection === "books") {

        content = renderIllustratedBook();

    }

    else if (activeSection === "adventures") {

        content = renderExpeditionMap();

    }

    else if (activeSection === "secrets") {

        content = currentPage === 0

            ? renderMemoryBoard()

            : renderSecretLetters();

    }

    portfolioContent.innerHTML = `

        ${createSectionHeading(section)}

        <div class="portfolio-page">

            ${content}

        </div>

    `;

    const totalPages = getPageCount();

    pageNumber.textContent =
        `Page ${currentPage + 1} of ${totalPages}`;

    previousPage.disabled = currentPage === 0;

    nextPage.disabled =
        currentPage === totalPages - 1;

    document.querySelector(".page-navigation")
        .style.display = totalPages === 1
            ? "none"
            : "flex";

    portfolioPanel.scrollTop = 0;

}


// ==========================================
// 18. OPEN PORTFOLIO SECTIONS
// ==========================================

function openPortfolio(sectionName) {

    if (portfolioOverlay.open) return;

    if (!portfolioData[sectionName]) return;

    activeSection = sectionName;
    currentPage = 0;

    portfolioClosing = false;
    portfolioAnimating = true;

    portfolioPanel.className =
        portfolioData[sectionName].theme;

    gsap.set(portfolioPanel, {

        clearProps: "transform,opacity,filter"

    });

    gsap.set(portfolioContent, {

        clearProps: "transform,opacity"

    });

    renderPortfolioPage();

    portfolioOverlay.showModal();


    // Select the correct entrance animation

    if (
        sectionName === "profile" ||
        sectionName === "books"
    ) {

        animateBookEntrance(sectionName);

    }

    else if (sectionName === "adventures") {

        animateAntiqueScroll();

    }

    else if (sectionName === "secrets") {

        animateTreasureEntrance();

    }

}


function finishPortfolioAnimation() {

    portfolioAnimating = false;

    closePortfolio.focus();

}


// ==========================================
// 19. JOURNAL AND BOOK OPENING ANIMATION
// ==========================================

function animateBookEntrance(sectionName) {

    const closedBook = document.createElement("div");

    closedBook.className = "closed-book";

    closedBook.innerHTML = `

        <div class="closed-book-decoration">

            ${sectionName === "books" ? "❦" : "✒"}

        </div>

        <h2>

            ${portfolioData[sectionName].title}

        </h2>

        <p>From the collection of G. Stilton</p>

    `;

    if (sectionName === "profile") {

        closedBook.style.background =
            "radial-gradient(ellipse, #805c42, #49301f)";

    }

    portfolioPanel.appendChild(closedBook);

    const entrance = gsap.timeline({

        onComplete: finishPortfolioAnimation

    });


    // Book enters the screen

    entrance.fromTo(portfolioPanel, {

        scale: 0.15,
        y: 180,
        rotation: -12,
        opacity: 0

    }, {

        scale: 1,
        y: 0,
        rotation: 0,
        opacity: 1,

        duration: 1.1,
        ease: "power3.out"

    });

    entrance.to({}, {

        duration: 0.4

    });


    // Book cover opens

    entrance.to(closedBook, {

        rotationY: -110,
        transformPerspective: 1600,

        opacity: 0,

        duration: 1,
        ease: "power2.inOut",

        onComplete: () => {

            closedBook.remove();

        }

    });

}


// ==========================================
// 20. ANTIQUE SCROLL MAP ANIMATION
// ==========================================

let mapOpeningTimeline = null;

function animateAntiqueScroll() {

    const wrapper =
        portfolioContent.querySelector(".scroll-wrapper");

    const map =
        wrapper.querySelector(".expedition-map");

    const leftRoller =
        wrapper.querySelector(".scroll-roller-left");

    const rightRoller =
        wrapper.querySelector(".scroll-roller-right");

    const pins =
        map.querySelectorAll(".map-location");

    const trail =
        map.querySelector(".map-trail");

    const instruction =
        portfolioContent.querySelector(".map-instruction");


    // Prepare the rolled parchment

    gsap.set(portfolioPanel, {

        opacity: 0,
        scale: 0.9

    });

    gsap.set(wrapper, {

        opacity: 0,
        scale: 0.85,
        y: 35

    });

    gsap.set(map, {

        clipPath: "inset(0% 49% 0% 49%)"

    });

    gsap.set(leftRoller, {

        left: "49%"

    });

    gsap.set(rightRoller, {

        left: "51%"

    });

    gsap.set(pins, {

        opacity: 0,
        scale: 0

    });

    gsap.set(trail, {

        opacity: 0

    });

    gsap.set(instruction, {

        opacity: 0

    });


    const scrollTimeline = gsap.timeline({
        onComplete: () => {
            mapOpeningTimeline = null;

            gsap.set(map, {
                clearProps: "clipPath"
            });

            finishPortfolioAnimation();
        }
    });

    mapOpeningTimeline = scrollTimeline;


    // Archive panel appears

    scrollTimeline.to(portfolioPanel, {

        opacity: 1,
        scale: 1,

        duration: 0.6,
        ease: "power2.out"

    });


    // Rolled parchment enters

    // Reveal the scroll only after it is rolled up

    scrollTimeline.set(wrapper, {

        visibility: "visible"

    });


    // Rolled parchment enters

    scrollTimeline.to(wrapper, {

        opacity: 1,
        scale: 1,
        y: 0,

        duration: 0.7,
        ease: "power3.out"

    });

    scrollTimeline.to({}, {

        duration: 0.35

    });

    scrollTimeline.addLabel("unroll");


    // Left roller opens

    scrollTimeline.to(leftRoller, {

        left: "0%",

        duration: 1.8,
        ease: "power2.inOut"

    }, "unroll");


    // Right roller opens

    scrollTimeline.to(rightRoller, {

        left: "100%",

        duration: 1.8,
        ease: "power2.inOut"

    }, "unroll");


    // Reveal map between the rollers

    scrollTimeline.to(map, {

        clipPath: "inset(0% 0% 0% 0%)",

        duration: 1.8,
        ease: "power2.inOut"

    }, "unroll");

    scrollTimeline.set(map, {

        clipPath: "none"

    });


    // Golden pins appear individually

    scrollTimeline.to(pins, {

        opacity: 1,
        scale: 1,

        duration: 0.45,
        stagger: 0.25,

        ease: "back.out(1.5)"

    });


    // Draw the dotted expedition trail

    const route = trail.querySelector("path");

    if (route) {

        const routeLength = route.getTotalLength();

        const svgNamespace =
            "http://www.w3.org/2000/svg";

        const routeMask =
            document.createElementNS(svgNamespace, "mask");

        routeMask.setAttribute(
            "id",
            "scrollRouteMask"
        );

        routeMask.setAttribute(
            "maskUnits",
            "userSpaceOnUse"
        );

        routeMask.setAttribute("x", "0");
        routeMask.setAttribute("y", "0");
        routeMask.setAttribute("width", "1000");
        routeMask.setAttribute("height", "1000");

        const revealPath = route.cloneNode(false);

        revealPath.setAttribute("stroke", "white");
        revealPath.setAttribute("stroke-width", "30");

        revealPath.removeAttribute("vector-effect");

        revealPath.setAttribute(

            "stroke-dasharray",

            `${routeLength} ${routeLength}`

        );

        revealPath.setAttribute(

            "stroke-dashoffset",

            routeLength

        );

        routeMask.appendChild(revealPath);

        trail.prepend(routeMask);

        route.setAttribute(

            "mask",

            "url(#scrollRouteMask)"

        );

        scrollTimeline.set(trail, {

            opacity: 1

        });

        scrollTimeline.to(revealPath, {

            attr: {

                "stroke-dashoffset": 0

            },

            duration: 1.6,
            ease: "power1.inOut"

        });

    }

    else {

        scrollTimeline.to(trail, {

            opacity: 1,
            duration: 0.8

        });

    }


    // Show the green instruction cloud

    scrollTimeline.to(instruction, {

        opacity: 1,
        duration: 0.5

    });

}


// ==========================================
// 21. TREASURE CHEST ENTRANCE
// ==========================================

function animateTreasureEntrance() {

    const entrance = gsap.timeline({

        onComplete: finishPortfolioAnimation

    });

    entrance.fromTo(portfolioPanel, {

        opacity: 0,
        scale: 0.2,
        y: 150,

        filter: "brightness(2)"

    }, {

        opacity: 1,
        scale: 1,
        y: 0,

        filter: "brightness(1)",

        duration: 1,
        ease: "power3.out"

    });

    entrance.from(".memory-photo", {

        opacity: 0,
        y: 60,
        scale: 0.5,

        duration: 0.7,
        stagger: 0.15,

        ease: "back.out(1.3)",

        clearProps: "transform,opacity"

    });

}


// ==========================================
// 22. OFFICE OBJECT CLICK EVENTS
// ==========================================

officeHotspots.forEach(object => {

    object.addEventListener("click", () => {

        if (!object.classList.contains("ready")) return;

        lastHotspot = object;

        openPortfolio(object.dataset.section);

    });

});


// ==========================================
// 23. BOOK PAGE-FLIPPING ANIMATION
// ==========================================

function changePortfolioPage(direction) {

    if (portfolioAnimating) return;

    if (portfolioClosing) return;

    if (immersiveDetailOpen) return;

    if (!portfolioOverlay.open) return;

    const newPage = currentPage + direction;

    if (newPage < 0 || newPage >= getPageCount()) {

        return;

    }

    portfolioAnimating = true;

    const isBook =

        activeSection === "books" ||

        activeSection === "profile";


    if (isBook) {

        playSoundEffect(pageTurnSFX);


        const turningPage = document.querySelector(

            direction === 1

                ? ".book-leaf:last-child"

                : ".book-leaf:first-child"

        );

        gsap.to(turningPage, {

            rotationY: direction === 1 ? -90 : 90,

            transformPerspective: 1600,

            transformOrigin:

                direction === 1

                    ? "left center"

                    : "right center",

            opacity: 0.25,

            duration: 0.45,
            ease: "power2.in",

            onComplete: () => {

                currentPage = newPage;

                renderPortfolioPage();

                const newLeaf = document.querySelector(

                    direction === 1

                        ? ".book-leaf:first-child"

                        : ".book-leaf:last-child"

                );

                gsap.fromTo(newLeaf, {

                    rotationY:

                        direction === 1 ? 90 : -90,

                    opacity: 0.25,

                    transformPerspective: 1600,

                    transformOrigin:

                        direction === 1

                            ? "right center"

                            : "left center"

                }, {

                    rotationY: 0,
                    opacity: 1,

                    duration: 0.55,
                    ease: "power2.out",

                    clearProps: "transform,opacity",

                    onComplete: () => {

                        portfolioAnimating = false;

                    }

                });

            }

        });

    }

    else {

        gsap.to(portfolioContent, {

            opacity: 0,
            duration: 0.25,

            onComplete: () => {

                currentPage = newPage;

                renderPortfolioPage();

                gsap.to(portfolioContent, {

                    opacity: 1,
                    duration: 0.4,

                    onComplete: () => {

                        portfolioAnimating = false;

                    }

                });

            }

        });

    }

}


previousPage.addEventListener("click", () => {

    changePortfolioPage(-1);

});


nextPage.addEventListener("click", () => {

    changePortfolioPage(1);

});


// ==========================================
// 24. MAP PIN INFORMATION CLOUDS
// ==========================================

function openMapPin(pin) {

    const index = Number(pin.dataset.location);

    const cloud = document.querySelector(

        `#expeditionCloud${index}`

    );

    const wasOpen =
        cloud.classList.contains("visible");

    document.querySelectorAll(".expedition-cloud")
        .forEach(item => {

            item.classList.remove("visible");

        });

    document.querySelectorAll(".map-location")
        .forEach(item => {

            item.classList.remove("active");

        });

    document.querySelectorAll(".map-pin")
        .forEach(item => {

            item.setAttribute("aria-expanded", "false");

        });

    if (!wasOpen) {

        cloud.classList.add("visible");

        pin.closest(".map-location")
            .classList.add("active");

        pin.setAttribute("aria-expanded", "true");

        gsap.fromTo(cloud, {

            opacity: 0,
            y: 12

        }, {

            opacity: 1,
            y: 0,

            duration: 0.4,
            ease: "power2.out"

        });

    }

}


// ==========================================
// 25. ENLARGED CHARACTER PHOTOGRAPHS
// ==========================================

function openImmersiveMemory(photograph, index) {

    if (immersiveDetailOpen || portfolioAnimating) return;

    immersiveDetailOpen = true;

    const memory = personalMemories[index];

    const originalRect =
        photograph.getBoundingClientRect();

    const stage = document.createElement("div");

    stage.className = "memory-stage";

    stage.setAttribute("role", "dialog");
    stage.setAttribute("aria-modal", "true");
    stage.setAttribute("aria-label", memory.name);

    stage.innerHTML = `

        <div class="memory-detail-layout">

            <div class="enlarged-memory-photo">

                <img
                    src="./assets/memories/${memory.image}"
                    alt="${memory.name}"
                >

                <h2>${memory.name}</h2>

            </div>

            <div class="memory-detail-information">

                <div class="green-cloud large-memory-cloud">

                    <h2>${memory.relationship}</h2>

                    <p>${memory.description}</p>

                </div>

                <button class="green-cloud memory-return">

                    ← Return to Memories

                </button>

            </div>

        </div>

    `;

    portfolioOverlay.appendChild(stage);

    portfolioPanel.inert = true;

    const enlargedPhoto =
        stage.querySelector(".enlarged-memory-photo");

    const information =
        stage.querySelector(".memory-detail-information");

    const returnButton =
        stage.querySelector(".memory-return");

    const finalRect =
        enlargedPhoto.getBoundingClientRect();

    const startX =

        originalRect.left +
        originalRect.width / 2 -

        finalRect.left -
        finalRect.width / 2;

    const startY =

        originalRect.top +
        originalRect.height / 2 -

        finalRect.top -
        finalRect.height / 2;

    const startScale =
        originalRect.width / finalRect.width;

    let memoryAnimating = true;


    gsap.set(stage, {

        opacity: 0

    });

    gsap.set(enlargedPhoto, {

        x: startX,
        y: startY,

        scale: startScale,
        rotation: memory.tilt

    });

    gsap.set(information, {

        opacity: 0,
        x: 60

    });


    const entrance = gsap.timeline({

        onComplete: () => {

            memoryAnimating = false;

            returnButton.focus();

        }

    });

    entrance.to(stage, {

        opacity: 1,
        duration: 0.4

    });

    entrance.to(enlargedPhoto, {

        x: 0,
        y: 0,

        scale: 1,
        rotation: -2,

        duration: 1,
        ease: "power3.inOut"

    }, "<");

    entrance.to(information, {

        opacity: 1,
        x: 0,

        duration: 0.7,
        ease: "power3.out"

    }, "-=0.2");


    // Return photograph to collection

    function returnMemory() {

        if (memoryAnimating) return;

        memoryAnimating = true;

        returnButton.disabled = true;

        const returnTimeline = gsap.timeline({

            onComplete: () => {

                stage.remove();

                portfolioPanel.inert = false;

                immersiveDetailOpen = false;

                closeImmersiveDetail = null;

                photograph.focus();

            }

        });

        returnTimeline.to(information, {

            opacity: 0,
            x: 60,

            duration: 0.35

        });

        returnTimeline.to(enlargedPhoto, {

            x: startX,
            y: startY,

            scale: startScale,
            rotation: memory.tilt,

            duration: 0.9,
            ease: "power3.inOut"

        });

        returnTimeline.to(stage, {

            opacity: 0,
            duration: 0.35

        });

    }

    returnButton.addEventListener(

        "click",

        returnMemory

    );

    closeImmersiveDetail = returnMemory;

}


// ==========================================
// 26. FULL-SCREEN CONFIDENTIAL LETTERS
// ==========================================

function openImmersiveLetter(envelope, index) {

    if (immersiveDetailOpen || portfolioAnimating) return;

    immersiveDetailOpen = true;

    const letter = confidentialLetters[index];

    const originalRect =
        envelope.getBoundingClientRect();

    const W = window.innerWidth;
    const H = window.innerHeight;

    const stage = document.createElement("div");

    stage.className = "letter-stage";

    stage.setAttribute("role", "dialog");
    stage.setAttribute("aria-modal", "true");
    stage.setAttribute("aria-label", letter.title);

    stage.innerHTML = `

        <article class="flying-letter">

            <div class="letter-inner">

                <p class="letter-masthead">

                    THE STILTON ARCHIVES

                </p>

                <div class="letter-emblem">❦</div>

                <h2>${letter.title}</h2>

                <hr class="section-divider">

                <div class="letter-message">

                    ${letter.content}

                </div>

                <div class="letter-signature">

                    G. Stilton

                </div>

                <button class="green-cloud letter-next">

                    Next →

                </button>

            </div>

        </article>

    `;

    portfolioOverlay.appendChild(stage);

    portfolioPanel.inert = true;

    const paper =
        stage.querySelector(".flying-letter");

    const inner =
        stage.querySelector(".letter-inner");

    const next =
        stage.querySelector(".letter-next");

    let letterAnimating = true;


    // Letter starts inside its envelope

    gsap.set(stage, {

        backgroundColor: "rgba(25,18,12,0)",

        backdropFilter: "blur(0px)"

    });

    gsap.set(paper, {

        left: originalRect.left + 12,

        top: originalRect.top + 12,

        width: originalRect.width - 24,

        height: originalRect.height - 24,

        opacity: 0,

        rotation: -3

    });

    gsap.set(inner, {

        opacity: 0

    });


    // Open envelope flap

    envelope.classList.add("envelope-open");

    const entrance = gsap.timeline({

        onComplete: () => {

            letterAnimating = false;

            next.focus();

        }

    });

    entrance.to({}, {

        duration: 0.45

    });


    // Letter emerges upwards

    entrance.to(paper, {

        opacity: 1,

        top: originalRect.top - 95,

        rotation: 0,

        duration: 0.65,
        ease: "power2.out"

    });

    entrance.addLabel("expand");


    // Expand letter to fill the screen

    entrance.to(stage, {

        backgroundColor: "rgba(25,18,12,0.82)",

        backdropFilter: "blur(8px)",

        duration: 0.8

    }, "expand");

    entrance.to(paper, {

        left: W * 0.02,
        top: H * 0.02,

        width: W * 0.96,
        height: H * 0.96,

        duration: 1.1,
        ease: "power3.inOut"

    }, "expand");

    entrance.to(inner, {

        opacity: 1,
        duration: 0.5

    });


    // Return letter to its envelope

    function returnLetter() {

        if (letterAnimating) return;

        letterAnimating = true;

        next.disabled = true;

        const rect =
            envelope.getBoundingClientRect();

        const returnTimeline = gsap.timeline({

            onComplete: () => {

                stage.remove();

                envelope.classList.remove(
                    "envelope-open"
                );

                portfolioPanel.inert = false;

                immersiveDetailOpen = false;

                closeImmersiveDetail = null;

                envelope.focus();

            }

        });

        returnTimeline.to(inner, {

            opacity: 0,
            duration: 0.25

        });

        returnTimeline.addLabel("shrink");


        // Shrink letter above its original envelope

        returnTimeline.to(paper, {

            left: rect.left + 12,

            top: rect.top - 95,

            width: rect.width - 24,

            height: rect.height - 24,

            duration: 0.9,
            ease: "power3.inOut"

        }, "shrink");

        returnTimeline.to(stage, {

            backgroundColor: "rgba(25,18,12,0)",

            backdropFilter: "blur(0px)",

            duration: 0.9

        }, "shrink");


        // Slide back inside the envelope

        returnTimeline.to(paper, {

            top: rect.top + 12,

            opacity: 0,

            duration: 0.55,
            ease: "power2.in"

        });

    }

    next.addEventListener("click", returnLetter);

    closeImmersiveDetail = returnLetter;

}


// ==========================================
// 27. INTERACTIVE CONTENT CLICK EVENTS
// ==========================================

portfolioContent.addEventListener("click", event => {

    if (portfolioAnimating) return;

    if (portfolioClosing) return;

    if (immersiveDetailOpen) return;

    const pin =
        event.target.closest(".map-pin");

    const photograph =
        event.target.closest(".memory-photo");

    const envelope =
        event.target.closest(".secret-envelope");


    if (pin) {

        openMapPin(pin);

    }

    else if (photograph) {

        openImmersiveMemory(

            photograph,

            Number(photograph.dataset.memory)

        );

    }

    else if (envelope) {

        openImmersiveLetter(

            envelope,

            Number(envelope.dataset.letter)

        );

    }

});


// ==========================================
// 28. RETURN TO OFFICE
// ==========================================

function returnToOffice() {

    if (!portfolioOverlay.open) return;

    if (portfolioClosing) return;

    if (activeSection === "adventures" && mapOpeningTimeline) {

        mapOpeningTimeline.kill();
        mapOpeningTimeline = null;
        portfolioAnimating = false;

    }


    if (portfolioAnimating) return;

    if (immersiveDetailOpen) return;

    portfolioClosing = true;

    portfolioAnimating = true;

    gsap.killTweensOf(portfolioPanel);

    gsap.killTweensOf(portfolioContent);

    gsap.to(portfolioPanel, {

        opacity: 0,
        scale: 0.85,

        duration: 0.4,
        ease: "power2.in",

        onComplete: () => {

            portfolioOverlay.close();

            gsap.set(portfolioPanel, {

                clearProps: "transform,opacity,filter"

            });

            gsap.set(portfolioContent, {

                clearProps: "transform,opacity"

            });

            portfolioAnimating = false;

            portfolioClosing = false;

            if (lastHotspot) {

                lastHotspot.focus();

            }

        }

    });

}


closePortfolio.addEventListener(

    "click",

    returnToOffice

);


// Close when clicking outside the portfolio

portfolioOverlay.addEventListener("click", event => {

    if (immersiveDetailOpen) return;

    if (event.target === portfolioOverlay) {

        returnToOffice();

    }

});


// ==========================================
// 29. KEYBOARD NAVIGATION
// ==========================================

portfolioOverlay.addEventListener("cancel", event => {

    event.preventDefault();

    if (immersiveDetailOpen) {

        if (closeImmersiveDetail) {

            closeImmersiveDetail();

        }

        return;

    }

    returnToOffice();

});


document.addEventListener("keydown", event => {

    if (!portfolioOverlay.open) return;


    // Keep navigation inside the enlarged detail

    if (immersiveDetailOpen) {

        if (event.key === "Escape") {

            event.preventDefault();

            if (closeImmersiveDetail) {

                closeImmersiveDetail();

            }

        }

        if (

            event.key === "ArrowLeft" ||

            event.key === "ArrowRight"

        ) {

            event.preventDefault();

        }

        if (event.key === "Tab") {

            const stage = portfolioOverlay.querySelector(

                ".letter-stage, .memory-stage"

            );

            const button =
                stage?.querySelector("button");

            if (button && !button.disabled) {

                event.preventDefault();

                button.focus();

            }

        }

        return;

    }


    // Normal portfolio navigation

    if (event.key === "ArrowRight") {

        event.preventDefault();

        changePortfolioPage(1);

    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        changePortfolioPage(-1);

    }

});


// ==========================================
// END OF GERONIMO STILTON PORTFOLIO
// ==========================================


// ==========================================
// WEBSITE SOUND EFFECTS
// ==========================================

const newspaperSFX = new Audio(
    "./assets/sounds/newspaper-rustle.mp3"
);

const pageTurnSFX = new Audio(
    "./assets/sounds/page-turn.mp3"
);

newspaperSFX.volume = 0.65;
pageTurnSFX.volume = 0.25;
pageTurnSFX.preload = "auto";

function playSoundEffect(sound) {

    if (!soundEnabled) return;

    sound.currentTime = sound === pageTurnSFX ? 0.4 : 0;

    sound.play().catch(() => {});

}

// Stop sound when the visitor turns it off

soundToggle.addEventListener("click", () => {

    if (!soundEnabled) {

        newspaperSFX.pause();
        pageTurnSFX.pause();

    }

});




// ==========================================
// BACKGROUND MUSIC AND INTERACTION SOUNDS
// ==========================================


// ==========================================
// REFINED BACKGROUND MUSIC AND SOUND EFFECTS
// ==========================================

const backgroundMusic = new Audio(
    "./assets/sounds/storybook-music.mp3"
);

const objectClickSFX = new Audio(
    "./assets/sounds/object-click.mp3"
);

backgroundMusic.loop = true;
backgroundMusic.volume = 0.07;
backgroundMusic.preload = "auto";

objectClickSFX.volume = 0.35;


// Background music

function startBackgroundMusic() {

    if (!soundEnabled) return;

    if (backgroundMusic.paused) {

        backgroundMusic.play().catch(() => { });

    }

}


// Attempt to start music when the website loads

window.addEventListener("load", () => {

    startBackgroundMusic();

});


// Start music after any visitor interaction

document.addEventListener("click", (event) => {

    if (!(event.target instanceof Element)) return;

    if (event.target.closest("#soundToggle")) return;

    if (!soundEnabled) return;

    startBackgroundMusic();

    // Only the four main office objects make a click sound

    const interactiveObject = event.target.closest(
        ".office-hotspot"
    );

    if (interactiveObject) {

        playSoundEffect(objectClickSFX);

    }

}, true);


// Sound toggle

soundToggle.addEventListener("click", () => {

    if (soundEnabled) {

        startBackgroundMusic();

    } else {

        backgroundMusic.pause();

        objectClickSFX.pause();

    }

});



// ==========================================
// CONNECT TO EXISTING SOUND TOGGLE
// ==========================================

soundToggle.addEventListener("click", () => {

    if (soundEnabled) {

        startBackgroundMusic();

        playSoundEffect(objectClickSFX);

    } else {

        backgroundMusic.pause();

        objectClickSFX.pause();

    }

});



let musicHasStarted = false;

soundToggle.textContent = "🔊 Play Music";

backgroundMusic.addEventListener("playing", () => {
    musicHasStarted = true;

    if (soundEnabled) {
        soundToggle.textContent = "🔊 Sound On";
    }
});

soundToggle.addEventListener("click", (event) => {

    if (!musicHasStarted && soundEnabled) {

        event.stopImmediatePropagation();
        startBackgroundMusic();

    }

}, true);
