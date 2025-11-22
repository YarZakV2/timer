
    document.getElementById("startTimer1").onclick = () => {
      let time = 60;
      document.getElementById("timer1Display").textContent = time + " хв";

      const timer1 = setInterval(() => {
        time--;
        document.getElementById("timer1Display").textContent = time + " хв";

        if (time === 30) {
          alert("Залишилось менше половини часу!");
        }

        if (time <= 0) {
          clearInterval(timer1);
          document.getElementById("timer1Display").textContent = "Час вийшов!";
        }
      }, 60000); 
    };


  
    document.getElementById("startBtn").onclick = () => {
      let timeMs = 30000;
      const startBtn = document.getElementById("startBtn");
      const timerBox = document.getElementById("timerBox");
      const animationBox = document.getElementById("animationBox");

      startBtn.disabled = true;

      const timer2 = setInterval(() => {
        timeMs -= 1;
        timerBox.textContent = (timeMs / 1000).toFixed(3);

        if (timeMs === 10000) {
          animationBox.classList.add("animate");
        }

        if (timeMs <= 0) {
          clearInterval(timer2);
          animationBox.classList.remove("animate");
          timerBox.textContent = "0.000";
          startBtn.disabled = false;
        }
      }, 1);
    };