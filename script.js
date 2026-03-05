$(document).ready(() => {
  const symbols = ["⚽", "🏀", "🏏", "🎾", "🏐", "🏓", "🥊", "🏸"];
  let cards = [...symbols, ...symbols];
  let firstCard = null;
  let secondCard = null;
  let lockBoard = false;
  let moves = 0;

  const shuffle = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  const createBoard = () => {
    $(".gameBoard").empty();
    shuffle(cards);
    cards.forEach((symbol) => {
      const card = $('<div class="card"></div>').data("symbol", symbol);
      $(".gameBoard").append(card);
    });
  };

  const resetTurn = () => {
    [firstCard, secondCard, lockBoard] = [null, null, false];
  };

  const checkMatch = () => {
    if (firstCard.data("symbol") === secondCard.data("symbol")) {
      firstCard.addClass("matched");
      secondCard.addClass("matched");
      resetTurn();
    } else {
      setTimeout(() => {
        firstCard.removeClass("flipped").text("");
        secondCard.removeClass("flipped").text("");
        resetTurn();
      }, 1000);
    }
  };

  function flipCard() {
    if (lockBoard || $(this).hasClass("flipped")) return;

    $(this).addClass("flipped").text($(this).data("symbol"));

    if (!firstCard) {
      firstCard = $(this);
      return;
    }

    secondCard = $(this);
    lockBoard = true;
    moves++;
    $("#moves").text(moves);
    checkMatch();
  }

  $("#restart").click(() => {
    moves = 0;
    $("#moves").text(moves);
    resetTurn();
    createBoard();
  });

  $(".gameBoard").on("click", ".card", flipCard);
  createBoard();
});
