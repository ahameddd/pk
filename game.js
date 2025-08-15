const rounds = [
    {
      phrase: 'when you ____ like that',
      answer: 'look',
      prompt: 'when someone was in love w me'
    },
    {
      phrase: '____ on me for letting it get to me',
      answer: 'shame',
      prompt: 'when someone was shittalking'
    },
    {
      phrase: 'how many ____ do you talk to btw',
      answer: 'guys',
      prompt: 'when someone was curious'
    },
    {
      phrase: '_____',
      answer: 'hamlin',
      prompt: "shakespeare's best work"
    },
    {
      phrase: 'i need some time to ____ things out',
      answer: 'sort',
      prompt: 'prioritizing mental health fr'
    },
    {
      phrase: 'fucking ______ i wish i never met you',
      answer: 'asshole',
      prompt: 'ragebaited successfully'
    }
  ];
  
  let current = 0;
  let attemptsLeft = 3;
  
  function showRound() {
    document.getElementById('prompt').textContent = rounds[current].prompt;
    document.getElementById('phrase').textContent = rounds[current].phrase.replace(/_+/g, '_'.repeat(rounds[current].answer.length));
    document.getElementById('guessInput').value = '';
    document.getElementById('guessInput').style.display = 'inline-block';
    document.getElementById('submitBtn').style.display = 'inline-block';
    document.getElementById('feedback').textContent = '';
    document.getElementById('attempts').textContent = `Attempts left: ${attemptsLeft}`;
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('submitBtn').disabled = false;
  }
  
  function submitGuess() {
    const input = document.getElementById('guessInput').value.trim().toLowerCase();
    const answer = rounds[current].answer.toLowerCase();
    if (input === answer) {
      document.getElementById('feedback').textContent = '✅ Correct!';
      document.getElementById('phrase').textContent = rounds[current].phrase.replace(/_+/, answer);
      document.getElementById('nextBtn').style.display = 'inline-block';
      document.getElementById('submitBtn').disabled = true;
    } else {
      attemptsLeft--;
      document.getElementById('feedback').textContent = '❌ Try again!';
      document.getElementById('attempts').textContent = `Attempts left: ${attemptsLeft}`;
      if (attemptsLeft === 0) {
        document.getElementById('feedback').textContent = `☹️ Out of attempts! The answer was: "${answer}".`;
        document.getElementById('phrase').textContent = rounds[current].phrase.replace(/_+/, answer);
        document.getElementById('nextBtn').style.display = 'inline-block';
        document.getElementById('submitBtn').disabled = true;
      }
    }
  }
  
  document.getElementById('submitBtn').addEventListener('click', submitGuess);
  
  document.getElementById('nextBtn').addEventListener('click', () => {
    if (current === rounds.length - 1) {
      // End of game message
      document.getElementById('prompt').textContent = '';
      document.getElementById('phrase').textContent = 'i knew youd get it all pk :>';
      document.getElementById('guessInput').style.display = 'none';
      document.getElementById('submitBtn').style.display = 'none';
      document.getElementById('nextBtn').style.display = 'none';
      document.getElementById('feedback').textContent = '';
      document.getElementById('attempts').textContent = '';
    } else {
      current++;
      attemptsLeft = 3;
      showRound();
    }
  });
  
  showRound();
  