const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((json) => displayLesson(json.data));
}
const removeActiveBtn=()=>{
    const lessonButtons = document.querySelectorAll("lesson-btn");
    console.log(lessonButtons);
    lessonButtons.forEach(btn =>btn.classList.remove("active"));
}
const loadLevelWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            removeActiveBtn();
            const clickBtn = document.getElementById(`lesson-btn-${id}`);
            //clickBtn.classList.add("active");
            displayLevelWords(data.data);
        })
}

const displayLevelWords = (words) => {
    const wordContainer = document.getElementById("word-container")
    wordContainer.innerHTML = "";

    if (words == 0) {
        wordContainer.innerHTML = `<div class="text-center col-span-full rounded-xl py-10 text-sky-100 space-y-6 font-bangla">
                <img class="mx-auto" src="./assets/alert-error.png" alt="" srcset="">
                <p class="text-2xl font-medium text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="text-4xl font-bold text-black">নেক্সট Lesson এ যান।</h2>
            </div>`

    }

    words.forEach((word) => {
        const card = document.createElement("div")
        card.innerHTML = `
        <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5">
                <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায় নি"}</h2>
                <p class="font-semibold my-5">Meaning/Pronunciation</p>
                <div class="font-bangla text-2xl font-medium">${word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি"} / ${word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায় নি"}</div>
                <div class="flex justify-between items-center mt-5">
                    <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                    <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>

                </div>
            </div>
        `
        wordContainer.appendChild(card)
    });


}

const displayLesson = (lessons) => {
    // 1. get the container and empty
    const levelContainer = document.getElementById("level-cointainer");
    levelContainer.innerHTML = "";

    // 2. get into every lessons

    for (let lesson of lessons) {
        // create Element
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
        <button id="lesson-btn-${lesson.level_no} " onClick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"> <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button>
        `;
        // 4. Append Child
        levelContainer.append(btnDiv);
    }
};

loadLessons();