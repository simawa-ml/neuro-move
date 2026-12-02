
/* =========================================
   1. MOBILE MENU
========================================= */

// Mengambil tombol menu dan navigasi
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

// Ketika tombol menu diklik
menuToggle.addEventListener("click", function () {

    // Menambah atau menghapus class active
    navMenu.classList.toggle("active");

});

// Menutup menu ketika link navigasi diklik
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");
        navLinks.forEach(function (navLink) {
            navLink.classList.toggle("active", navLink === link);
        });

    });

});

const navSections = Array.from(navLinks)
    .map(function (link) {
        return {
            link: link,
            section: document.querySelector(link.getAttribute("href"))
        };
    })
    .filter(function (item) {
        return item.section;
    });

function updateActiveNavLink() {
    const scrollPosition = window.scrollY + document.querySelector(".navbar").offsetHeight + 1;
    let activeSection = navSections[0];

    navSections.forEach(function (item) {
        const sectionTop = item.section.getBoundingClientRect().top + window.scrollY;

        if (sectionTop <= scrollPosition) {
            activeSection = item;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.toggle("active", activeSection && link === activeSection.link);
    });
}

window.addEventListener("scroll", updateActiveNavLink, { passive: true });
window.addEventListener("resize", updateActiveNavLink);
updateActiveNavLink();


/* =========================================
   2. SCROLL REVEAL ANIMATION
========================================= */

// Mengambil semua elemen yang ingin dianimasikan
const revealElements = document.querySelectorAll(
    ".section-label, .section-title, .section-subtitle, " +
    ".intro-card, .material-card, .flow-step, " +
    ".comparison-card, .fact-content, .quiz-box"
);

// Menambahkan class reveal
revealElements.forEach(function (element) {

    element.classList.add("reveal");

});

// Observer untuk mendeteksi posisi elemen saat scroll
const revealObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            // Jika elemen masuk ke layar
            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                // Animasi hanya dijalankan sekali
                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

// Menjalankan observer pada setiap elemen
revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* =========================================
   3. QUIZ DATA
========================================= */

// Semua pertanyaan dan jawaban disimpan di sini
// correct = index jawaban yang benar
// Index dimulai dari 0
// Contoh: pilihan pertama = 0, pilihan kedua = 1

const quizData = [

    {
        question: "Apa fungsi utama otak dalam sistem saraf manusia?",
        answers: [
            "Menghubungkan tulang satu sama lain",
            "Mengolah informasi dan mengoordinasikan tubuh",
            "Menghasilkan gerakan dengan berkontraksi",
            "Mengangkut oksigen ke seluruh tubuh"
        ],
        correct: 1,
        explanation:
            "Benar! Otak merupakan pusat pengolahan informasi " +
            "dan koordinasi berbagai aktivitas tubuh."
    },

    {
        question: "Bagian sistem saraf yang menjadi jalur penghantar impuls dan pusat refleks tertentu adalah...",
        answers: [
            "Tulang rusuk",
            "Otot lengan",
            "Sumsum tulang belakang",
            "Sendi lutut"
        ],
        correct: 2,
        explanation:
            "Sumsum tulang belakang menghantarkan impuls saraf " +
            "dan berperan sebagai pusat refleks tertentu."
    },

    {
        question: "Apa fungsi utama tulang dalam sistem gerak?",
        answers: [
            "Mengolah seluruh informasi yang diterima tubuh",
            "Menghasilkan impuls listrik",
            "Menghubungkan saraf dengan otak",
            "Menopang tubuh dan melindungi organ"
        ],
        correct: 3,
        explanation:
            "Tulang berfungsi menopang tubuh, memberikan bentuk, " +
            "serta melindungi organ-organ penting."
    },

    {
        question: "Ketika seseorang menekuk lengannya untuk mengambil buku, bagian yang membantu menghubungkan tulang dan memungkinkan gerakan adalah...",
        answers: [
            "Sendi",
            "Saraf tepi",
            "Otak",
            "Kulit"
        ],
        correct: 0,
        explanation:
            "Sendi menghubungkan tulang dan memungkinkan " +
            "berbagai gerakan, seperti menekuk siku."
    },

    {
        question: "Mengapa tubuh dapat melakukan gerakan?",
        answers: [
            "Karena tulang bergerak sendiri tanpa bantuan",
            "Karena otak tidak berhubungan dengan tubuh",
            "Karena tulang, sendi, otot, dan sistem saraf bekerja sama",
            "Karena seluruh organ memiliki fungsi yang sama"
        ],
        correct: 2,
        explanation:
            "Gerakan terjadi melalui kerja sama sistem saraf " +
            "dengan tulang, sendi, dan otot."
    }

];


/* =========================================
   4. QUIZ VARIABLES
========================================= */

// Menyimpan nomor soal yang sedang ditampilkan
let currentQuestion = 0;

// Menyimpan jumlah jawaban benar
let score = 0;

// Mengecek apakah pengguna sudah memilih jawaban
let answerSelected = false;


// Mengambil elemen HTML quiz
const questionCounter = document.getElementById("questionCounter");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const answerContainer = document.getElementById("answerContainer");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");

const quizBox = document.getElementById("quizBox");
const quizResult = document.getElementById("quizResult");

const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const scoreNumber = document.getElementById("scoreNumber");
const resultMessage = document.getElementById("resultMessage");
const restartButton = document.getElementById("restartButton");


/* =========================================
   5. SHOW QUESTION
========================================= */

// Fungsi untuk menampilkan soal
function showQuestion() {

    // Mengambil data soal saat ini
    const question = quizData[currentQuestion];

    // Mengubah nomor soal
    questionCounter.textContent =
        "QUESTION " + (currentQuestion + 1) +
        " / " + quizData.length;

    // Mengubah progress bar
    const progress = (currentQuestion / quizData.length) * 100;

    progressFill.style.width = progress + "%";

    // Menampilkan pertanyaan
    questionText.textContent = question.question;

    // Mengosongkan pilihan jawaban sebelumnya
    answerContainer.innerHTML = "";

    // Mengosongkan feedback
    feedback.textContent = "";
    feedback.className = "feedback";

    // Reset status jawaban
    answerSelected = false;

    // Menonaktifkan tombol next
    nextButton.disabled = true;

    nextButton.textContent = "Pilih jawaban terlebih dahulu";


    // Membuat pilihan jawaban
    question.answers.forEach(function (answer, index) {

        // Membuat tombol pilihan
        const button = document.createElement("button");

        button.classList.add("answer-option");

        // Menambahkan huruf A, B, C, D
        const answerLetter = String.fromCharCode(65 + index);

        button.textContent = answerLetter + ". " + answer;

        // Ketika pilihan diklik
        button.addEventListener("click", function () {

            selectAnswer(index, button);

        });

        // Memasukkan tombol ke dalam HTML
        answerContainer.appendChild(button);

    });

}


/* =========================================
   6. SELECT ANSWER
========================================= */

// Fungsi saat pengguna memilih jawaban
function selectAnswer(selectedIndex, selectedButton) {

    // Jika sudah memilih, tidak bisa memilih lagi
    if (answerSelected) {
        return;
    }

    // Tandai pengguna sudah memilih
    answerSelected = true;

    // Mengambil soal yang sedang dikerjakan
    const question = quizData[currentQuestion];

    // Mengambil semua tombol jawaban
    const allButtons = document.querySelectorAll(".answer-option");


    // Jika jawabannya benar
    if (selectedIndex === question.correct) {

        score++;

        selectedButton.classList.add("correct");

        feedback.textContent = "✓ CORRECT! " + question.explanation;

        feedback.classList.add("success");

    }

    // Jika jawabannya salah
    else {

        selectedButton.classList.add("wrong");

        feedback.textContent = "✕ NOT QUITE. " + question.explanation;

        feedback.classList.add("error");

        // Menampilkan jawaban yang benar
        allButtons[question.correct].classList.add("correct");

    }


    // Menonaktifkan semua pilihan setelah memilih
    allButtons.forEach(function (button) {

        button.disabled = true;

    });


    // Mengaktifkan tombol berikutnya
    nextButton.disabled = false;

    // Jika masih ada soal
    if (currentQuestion < quizData.length - 1) {

        nextButton.textContent = "Next Question →";

    }

    // Jika soal terakhir
    else {

        nextButton.textContent = "See My Result →";

    }

}


/* =========================================
   7. NEXT QUESTION
========================================= */

// Event tombol next
nextButton.addEventListener("click", function () {

    // Jika belum menjawab, hentikan
    if (!answerSelected) {
        return;
    }

    // Jika masih ada pertanyaan berikutnya
    if (currentQuestion < quizData.length - 1) {

        currentQuestion++;

        showQuestion();

    }

    // Jika semua soal selesai
    else {

        showResult();

    }

});


/* =========================================
   8. SHOW QUIZ RESULT
========================================= */

// Fungsi menampilkan hasil
function showResult() {

    // Sembunyikan quiz
    quizBox.classList.add("hidden");

    // Tampilkan hasil
    quizResult.classList.remove("hidden");

    // Mengubah progress menjadi 100%
    progressFill.style.width = "100%";

    // Menampilkan skor
    scoreNumber.textContent = score + " / " + quizData.length;


    // Pesan berdasarkan hasil
    if (score === quizData.length) {

        resultIcon.textContent = "🏆";
        resultTitle.textContent = "PERFECT SCORE!";
        resultMessage.textContent =
            "Luar biasa! Kamu memahami materi sistem saraf " +
            "dan sistem gerak dengan sangat baik.";

    }

    else if (score >= 3) {

        resultIcon.textContent = "⚡";
        resultTitle.textContent = "GREAT JOB!";
        resultMessage.textContent =
            "Bagus! Kamu sudah memahami sebagian besar materi. " +
            "Coba pelajari kembali bagian yang masih belum kamu kuasai.";

    }

    else {

        resultIcon.textContent = "🧠";
        resultTitle.textContent = "KEEP LEARNING!";
        resultMessage.textContent =
            "Tidak masalah! Belajar adalah proses. " +
            "Jelajahi kembali materinya lalu coba quiz sekali lagi.";

    }

}


/* =========================================
   9. RESTART QUIZ
========================================= */

// Tombol mengulang quiz
restartButton.addEventListener("click", function () {

    // Mengembalikan nilai ke awal
    currentQuestion = 0;
    score = 0;
    answerSelected = false;

    // Menampilkan quiz lagi
    quizBox.classList.remove("hidden");

    // Menyembunyikan hasil
    quizResult.classList.add("hidden");

    // Memulai dari soal pertama
    showQuestion();

});


/* =========================================
   10. START QUIZ
========================================= */

// Soal pertama langsung ditampilkan
showQuestion();