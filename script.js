function showFuture(career) {
    document.querySelector('.options').classList.add('hidden');
    document.getElementById('question').classList.add('hidden');
    document.getElementById('result').classList.remove('hidden');

    const title = document.getElementById('result-title');
    const text = document.getElementById('result-text');
    const photoArea = document.getElementById('photo-area');
    // if (career === 'Doctor') {
    //     title.innerText = "የነገዋ ዶክተር! 🩺";
    //     text.innerText = "I can already see you in that white coat,sa";
    //     photoArea.innerHTML='<img src="doctor.png"class="profile-pic">';
    // } else if (career === 'Engineer') {
    //     title.innerText = "የነገዋ ኢንጂነር! 🏗️";
    //     text.innerText = "ትልልቅ ህንፃዎችንና መንገዶችን ስትነድፊ ይታየኛል። ለዛሬው Physics እና Math ላይ ትኩረት አድርጊ። አንቺ ትችያለሽ!";
    // } else {
    //     title.innerText = "የነገዋ ሳይንቲስት! 🧬";
    //     text.innerText = "አዳዲስ ነገሮችን እየፈለሰፍሽ አለምን ስትቀይሪ ይታየኛል። ጥናትሽን በደስታ ቀጥይ!";
    // }
   if (career === 'Doctor') {
    title.innerText = "The Pride of Your Family! 🩺";
    text.innerText = "You are not just studying for a grade; you are studying to carry the hopes of your family. Imagine the day you wear that white coat and make them proud. Keep pushing in Biology and Chemistry your success is their greatest reward!pleas study; my dear friend ✨";
    photoArea.innerHTML = '<img src="dd.jpg" class="profile-pic">';
} 
else if (career === 'Engineer') {
    title.innerText = "A Future Built on Hard Work! 🏗️";
    text.innerText = "Your family sees a bright future in you. Every hour you spend on Physics and Math is a step toward building the life they dreamed for you. Stay strong and stay focused. You are their greatest investment! you are great woman 🚀";
    photoArea.innerHTML = '<img src="engi.jpg" class="profile-pic">';
} 

else {
    title.innerText = "The Scientist of the House! 🧪";
    text.innerText = "Your curiosity and brilliance are the pride of your home. Your family is waiting for the day you change the world with your discoveries. Keep studying with passion—they believe in you more than anyone! 🔬";
photoArea.innerHTML = '<img src="sci.jpg" class="profile-pic">';
}
}