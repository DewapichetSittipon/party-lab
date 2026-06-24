import type { GameTranslation } from "@/types/game";

export const gamesEn: Record<string, GameTranslation> = {
  werewolf: {
    description: "A game of deception and logic — find the hidden Werewolves in the village before it's too late.",
    tags: ["Team", "Discussion", "Large Group"],
    sections: {
      setup: [
        {
          text: "Choose 1 Moderator — this player does not participate but runs the game.",
          note: "The Moderator should be someone who has played before.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Deal role cards to every player face-down — no peeking.",
          note: "Adjust the number of Werewolves based on group size.",
          warning: "",
          subSteps: [
            { text: "7-9 players: 2 Werewolves", note: "", warning: "" },
            { text: "10-15 players: 3 Werewolves", note: "", warning: "" },
            { text: "16+ players: 4 Werewolves", note: "", warning: "" },
          ],
        },
        {
          text: "Everyone looks at their role card then keeps it hidden.",
          note: "",
          warning: "Do not reveal your role to anyone before the game instructs you to.",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Night Phase — Moderator tells everyone to close their eyes.",
          note: "",
          warning: "No peeking at others.",
          subSteps: [
            { text: "Werewolves open eyes — identify each other, then point to a target.", note: "Moderator notes the victim.", warning: "" },
            { text: "Werewolves close eyes.", note: "", warning: "" },
            { text: "Seer opens eyes (if present) — points to any player; Moderator nods or shakes head.", note: "", warning: "" },
          ],
        },
        {
          text: "Day Phase — Moderator announces who was eliminated. That player is out of the game.",
          note: "Eliminated players may not speak or share information.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Remaining players debate and vote to eliminate one suspect.",
          note: "Recommended debate time: 5 minutes.",
          warning: "",
          subSteps: [
            { text: "All players point simultaneously on the Moderator's count of 3.", note: "", warning: "" },
            { text: "The player with the most votes is eliminated.", note: "On a tie, hold a runoff vote.", warning: "" },
          ],
        },
        {
          text: "The game continues until one side wins.",
          note: "Villagers win when all Werewolves are eliminated. Werewolves win when their number equals or exceeds the villagers.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  uno: {
    description: "A card game for all ages — shed your hand before everyone else and don't forget to shout UNO!",
    tags: ["Family", "Cards", "All Ages"],
    sections: {
      setup: [
        {
          text: "Shuffle the deck and deal 7 cards to each player.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Place the remaining deck face-down in the center and flip the top card to start the discard pile.",
          note: "If the top card is a Wild, flip again.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Players take turns discarding a card that matches the color or number of the top discard.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Match the color.", note: "", warning: "" },
            { text: "Match the number.", note: "", warning: "" },
            { text: "Wild cards can always be played.", note: "", warning: "" },
          ],
        },
        {
          text: "If you have no playable card, draw 1 from the deck.",
          note: "If the drawn card can be played, you may play it immediately.",
          warning: "",
          subSteps: [],
        },
        {
          text: "When you have 1 card left, shout UNO! before playing it.",
          note: "",
          warning: "Forgetting to call UNO means drawing 2 penalty cards.",
          subSteps: [],
        },
        {
          text: "The first player to empty their hand wins the round.",
          note: "Score the remaining cards in opponents' hands — first to 500 points wins the game.",
          warning: "",
          subSteps: [
            { text: "Number cards: face value.", note: "", warning: "" },
            { text: "Action cards (Skip, Reverse, Draw Two): 20 points.", note: "", warning: "" },
            { text: "Wild and Wild Draw Four: 50 points.", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  charades: {
    description: "Act out a word using only gestures — no talking, no pointing, let your team guess as many as possible.",
    tags: ["Team", "Fun", "No Equipment"],
    sections: {
      setup: [
        {
          text: "Divide players into 2 equal teams.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Prepare words or phrases to act out (written on paper or use an app).",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "The active player receives a secret word and must act it out for their team within 60 seconds.",
          note: "",
          warning: "No talking, no pointing at letters, no mouthing words.",
          subSteps: [],
        },
        {
          text: "The team that guesses correctly earns 1 point; teams alternate.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "The team with the most points after the agreed number of rounds wins.",
          note: "Recommended: 3-5 rounds per team.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  jenga: {
    description: "Pull blocks one at a time without toppling the tower — a game of skill and nerves everyone loves.",
    tags: ["Skill", "Family", "All Ages"],
    sections: {
      setup: [
        {
          text: "Stack all 54 blocks into a tower of 18 layers.",
          note: "Each layer has 3 blocks placed perpendicular to the layer below.",
          warning: "",
          subSteps: [],
        },
        {
          text: "The person who built the tower goes first.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Using one hand, remove any block from any layer except the top.",
          note: "You may steady the tower with the other hand but cannot use both hands to remove a block.",
          warning: "Do not pull blocks from the topmost layer.",
          subSteps: [
            { text: "You may touch blocks to test them; once moved significantly you must play or return it.", note: "", warning: "" },
            { text: "Place the removed block on top of the tower, perpendicular to the layer below.", note: "", warning: "" },
          ],
        },
        {
          text: "Play continues until the tower falls.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "The player who causes the tower to fall loses.",
          note: "The player who went before the loser is declared the winner.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  dobble: {
    description: "Spot the matching symbol as fast as you can — a lightning-fast visual game for everyone.",
    tags: ["Reflexes", "Family", "Fast-Paced"],
    sections: {
      setup: [
        {
          text: "Deal 1 card to each player face-down.",
          note: "The remaining cards form the central pile face-down.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Flip the central pile face-up — everyone searches for the symbol that matches their own card.",
          note: "Every Dobble card shares exactly 1 symbol with every other card.",
          warning: "",
          subSteps: [],
        },
        {
          text: "The first player to call out the matching symbol takes the central card.",
          note: "The player with the most cards when the pile runs out wins.",
          warning: "Name the symbol correctly — a wrong call means returning a card to the pile.",
          subSteps: [],
        },
      ],
    },
  },
  pictionary: {
    description: "Draw a word for your team to guess — no talking, no pointing, just a pencil and imagination.",
    tags: ["Team", "Drawing", "Creative"],
    sections: {
      setup: [
        {
          text: "Divide into 2 or more teams, each with a drawing board and marker.",
          note: "Teams of 2-6 work best.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Prepare word cards — each card has a word to draw.",
          note: "Without ready-made cards, write words on slips of paper and fold them into a cup.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "The artist draws a word card and illustrates it without revealing the word, giving their team 60 seconds to guess.",
          note: "",
          warning: "No talking, no sounds, no pointing, no writing letters or numbers.",
          subSteps: [
            { text: "The team may guess as many times as they like.", note: "", warning: "" },
            { text: "A correct guess within the time limit earns 1 point.", note: "", warning: "" },
          ],
        },
        {
          text: "Rotate the artist role within each team and play until a round or point goal is reached.",
          note: "Recommended target: 10 points.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  taboo: {
    description: "Describe a word without using 5 forbidden words — whichever team guesses more wins.",
    tags: ["Team", "Words", "Fun"],
    sections: {
      setup: [
        {
          text: "Divide into 2 teams; the first player from Team A starts.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "The opposing team sends 1 representative as the 'Watcher' to monitor for cheating.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "The active player flips a card and describes the key word without using any of the 5 taboo words listed below it.",
          note: "You may use sentences, examples, or synonyms.",
          warning: "No using any part of a taboo word, no sound effects, no gestures.",
          subSteps: [
            { text: "Correct guess: 1 point — flip to the next card immediately.", note: "", warning: "" },
            { text: "Skipping a card: -1 point. Watcher catches a taboo word: -1 point.", note: "", warning: "" },
          ],
        },
        {
          text: "When 90 seconds expire, teams switch.",
          note: "Play 3-5 rounds per team; the highest score wins.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "exploding-kittens": {
    description: "Dodge the Exploding Kitten card using special cards — last player standing wins.",
    tags: ["Cards", "Strategy", "Funny"],
    sections: {
      setup: [
        {
          text: "Remove the Exploding Kitten cards. Shuffle the rest and deal 7 cards plus 1 Defuse to each player.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Shuffle the Exploding Kittens back into the deck (count = players − 1) and place face-down in the center.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Play any number of cards from your hand (or none), then draw 1 card to end your turn.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Draw an Exploding Kitten — Boom! You must play a Defuse or you're out.", note: "", warning: "" },
            { text: "If you have a Defuse, use it and secretly reinsert the Kitten anywhere in the deck.", note: "", warning: "" },
            { text: "No Defuse — you're eliminated.", note: "", warning: "" },
          ],
        },
        {
          text: "Key special cards:",
          note: "",
          warning: "",
          subSteps: [
            { text: "Skip: end your turn without drawing.", note: "", warning: "" },
            { text: "Attack: force the next player to take 2 turns.", note: "", warning: "" },
            { text: "See The Future: secretly view the top 3 cards.", note: "", warning: "" },
            { text: "Shuffle: shuffle the deck.", note: "", warning: "" },
          ],
        },
        {
          text: "The last player who hasn't exploded wins.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "never-have-i-ever": {
    description: "Reveal experiences you've never had — a social party game that lets you know your friends better.",
    tags: ["Social", "Icebreaker", "No Equipment"],
    sections: {
      setup: [
        {
          text: "Every player holds out 5 fingers.",
          note: "More players = more fun.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Players take turns saying 'Never Have I Ever…' followed by something they've never done.",
          note: "Example: 'Never Have I Ever traveled abroad alone.'",
          warning: "",
          subSteps: [
            { text: "Anyone who HAS done that thing must fold down 1 finger.", note: "", warning: "" },
            { text: "The first player to fold all fingers loses (or takes a penalty as agreed).", note: "", warning: "" },
          ],
        },
        {
          text: "Play continues until all fingers are folded or for an agreed number of rounds.",
          note: "You can theme the questions — travel, food, relationships, etc. — for extra fun.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "two-truths-and-a-lie": {
    description: "State 2 truths and 1 lie — let others guess which statement is the lie.",
    tags: ["Icebreaker", "Social", "No Equipment"],
    sections: {
      setup: [
        {
          text: "Each player thinks of 3 statements — 2 true and 1 false.",
          note: "Recommended: take 2-3 minutes to think.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "The active player reads all 3 statements without revealing which is true or false.",
          note: "Order them however you like.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Other players vote on which statement they think is the lie.",
          note: "",
          warning: "",
          subSteps: [
            { text: "A player who guesses correctly earns 1 point.", note: "", warning: "" },
            { text: "If nobody guesses correctly, the active player earns 2 points.", note: "", warning: "" },
          ],
        },
        {
          text: "Rotate until everyone has had a turn; the highest scorer wins.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  codenames: {
    description: "A secret agent gives 1-word clues to help their team identify spies on a word grid — teamwork and vocabulary under pressure.",
    tags: ["Team", "Words", "Strategy"],
    sections: {
      setup: [
        {
          text: "Lay out 25 word cards in a 5×5 grid.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Split into 2 teams; each team selects 1 Spymaster.",
          note: "Spymasters share a Key Card that reveals which words belong to which team.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Both Spymasters see the Key Card — other players must not look.",
          note: "The Key Card also shows which team goes first (the team with more agents).",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "The Spymaster gives 1 clue word + a number indicating how many cards relate to it.",
          note: "The clue word must not appear on the table.",
          warning: "Spymasters may only give the clue word and number — nothing else.",
          subSteps: [
            { text: "Example: 'Ocean 3' means 3 cards on the grid relate to the ocean.", note: "", warning: "" },
          ],
        },
        {
          text: "Team members discuss and touch a card they believe is theirs.",
          note: "You may guess up to (number + 1) cards per turn.",
          warning: "",
          subSteps: [
            { text: "Correct: reveal the card in your team's color — continue or stop.", note: "", warning: "" },
            { text: "Wrong: reveal in the actual color — turn ends immediately.", note: "", warning: "" },
            { text: "Hit the Assassin card: instant loss!", note: "", warning: "" },
          ],
        },
        {
          text: "The first team to flip all their cards wins.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  coup: {
    description: "Lie, bluff, and eliminate rivals — a short, fierce bluffing game packed with strategy.",
    tags: ["Bluffing", "Strategy", "Fast"],
    sections: {
      setup: [
        {
          text: "Shuffle the character cards and deal 2 face-down to each player.",
          note: "5 character types: Duke, Assassin, Captain, Ambassador, Contessa.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Give each player 2 coins; place the Bank in the center.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Take 1 action per turn — you may claim any character even if you don't hold that card.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Income: take 1 coin (cannot be blocked).", note: "", warning: "" },
            { text: "Foreign Aid: take 2 coins (Duke can block).", note: "", warning: "" },
            { text: "Coup: pay 7 coins to eliminate 1 of another player's cards (cannot be blocked).", note: "", warning: "" },
            { text: "Duke: take 3 coins / Captain: steal 2 coins from another player.", note: "", warning: "" },
            { text: "Assassin: pay 3 coins to kill another's card (Contessa can block).", note: "", warning: "" },
          ],
        },
        {
          text: "Any player may 'Challenge' if they suspect a bluff.",
          note: "",
          warning: "",
          subSteps: [
            { text: "If bluffing: the challenged player loses 1 card.", note: "", warning: "" },
            { text: "If telling the truth: the challenger loses 1 card.", note: "", warning: "" },
          ],
        },
        {
          text: "A player who loses both cards is eliminated; the last player standing wins.",
          note: "",
          warning: "If you have 10 coins you MUST Coup on your turn.",
          subSteps: [],
        },
      ],
    },
  },
  skull: {
    description: "Bid on how many roses you can flip without hitting a skull — the simplest bluffing game with the deepest strategy.",
    tags: ["Bluffing", "Psychology", "Simple"],
    sections: {
      setup: [
        {
          text: "Each player gets 4 discs — 3 roses and 1 skull.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Everyone places 1 disc face-down in front of themselves.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Round 1 — each player either places an additional disc or opens bidding.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Place a disc: stack it face-down on your own pile.", note: "", warning: "" },
            { text: "Open bidding: announce how many roses you will flip.", note: "", warning: "" },
          ],
        },
        {
          text: "Once bidding opens, players raise the bid or pass.",
          note: "The highest bidder must prove their claim.",
          warning: "",
          subSteps: [],
        },
        {
          text: "The winning bidder flips discs starting from their own pile, then others'.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Flip the bid without hitting a skull: earn 1 point (2 points wins the game).", note: "", warning: "" },
            { text: "Flip a skull: lose 1 disc at random (0 discs = eliminated).", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  "sushi-go": {
    description: "Pick a sushi card and pass the rest — collect the highest-scoring combination before the deck runs out.",
    tags: ["Cards", "Drafting", "Family"],
    sections: {
      setup: [
        {
          text: "Shuffle and deal cards according to player count.",
          note: "",
          warning: "",
          subSteps: [
            { text: "2 players: 10 cards each.", note: "", warning: "" },
            { text: "3 players: 9 cards each.", note: "", warning: "" },
            { text: "4 players: 8 cards each.", note: "", warning: "" },
            { text: "5 players: 7 cards each.", note: "", warning: "" },
          ],
        },
      ],
      gameplay: [
        {
          text: "Everyone simultaneously picks 1 card and places it face-down, then passes the remainder to the next player.",
          note: "All reveal simultaneously.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Repeat until hands are empty, then score each card type.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Maki Rolls: most collected earns 6 pts, second most earns 3 pts.", note: "", warning: "" },
            { text: "Tempura: every pair scores 5 pts.", note: "", warning: "" },
            { text: "Sashimi: every set of 3 scores 10 pts.", note: "", warning: "" },
            { text: "Dumpling: 1, 3, 6, 10, 15 pts for 1–5 cards.", note: "", warning: "" },
            { text: "Pudding: scored at game end — most +6 pts, fewest -6 pts.", note: "", warning: "" },
          ],
        },
        {
          text: "Play 3 rounds; the player with the highest total score wins.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "secret-hitler": {
    description: "An intense political social deduction game — Liberals must stop Fascists from putting Hitler in power.",
    tags: ["Social Deduction", "Political", "Large Group"],
    sections: {
      setup: [
        {
          text: "Deal secret role cards: Liberal, Fascist, or Hitler (according to player count).",
          note: "",
          warning: "Do not reveal your role.",
          subSteps: [
            { text: "5-6 players: 1 Fascist, 1 Hitler, rest Liberal.", note: "", warning: "" },
            { text: "7-8 players: 2 Fascists, 1 Hitler, rest Liberal.", note: "", warning: "" },
            { text: "9-10 players: 3 Fascists, 1 Hitler, rest Liberal.", note: "", warning: "" },
          ],
        },
        {
          text: "Fascists close eyes — Hitler raises hand (eyes still closed) — Fascists open eyes to identify Hitler.",
          note: "In 5-6 player games, Hitler also sees the Fascists.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Prepare the Policy deck: 6 Liberal + 11 Fascist policies, shuffled.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "A President is selected in order and nominates a Chancellor (who must be approved by majority vote).",
          note: "",
          warning: "",
          subSteps: [
            { text: "Vote passes: government is formed.", note: "", warning: "" },
            { text: "Vote fails 3 times in a row: the top Policy card is enacted automatically.", note: "", warning: "" },
          ],
        },
        {
          text: "President draws 3 Policy cards, discards 1, and passes the remaining 2 to the Chancellor.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Chancellor discards 1 and enacts the remaining Policy.", note: "", warning: "" },
          ],
        },
        {
          text: "Liberals win: enact 5 Liberal Policies OR successfully assassinate Hitler.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Fascists win: enact 6 Fascist Policies OR elect Hitler as Chancellor after 3+ Fascist Policies.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "the-resistance": {
    description: "Spy or Resistance? Build a Mission team that succeeds without letting spies commit sabotage.",
    tags: ["Social Deduction", "Team", "Large Group"],
    sections: {
      setup: [
        {
          text: "Deal secret role cards: Resistance (good) or Spy (evil).",
          note: "",
          warning: "",
          subSteps: [
            { text: "5 players: 2 Spies.", note: "", warning: "" },
            { text: "6 players: 2 Spies.", note: "", warning: "" },
            { text: "7-8 players: 3 Spies.", note: "", warning: "" },
            { text: "9-10 players: 4 Spies.", note: "", warning: "" },
          ],
        },
        {
          text: "All Spies close eyes, then open together to identify each other.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "The Leader proposes a Mission team (size per the table); everyone votes approve/reject.",
          note: "5 consecutive rejected teams: Spies win immediately.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Mission members secretly submit a Success or Fail card (only Spies may play Fail).",
          note: "Cards are shuffled and revealed together.",
          warning: "",
          subSteps: [
            { text: "1 or more Fail cards (some missions require 2): Mission fails.", note: "", warning: "" },
            { text: "No Fail cards: Mission succeeds.", note: "", warning: "" },
          ],
        },
        {
          text: "Resistance wins 3 Missions / Spies win when 3 Missions fail.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  dixit: {
    description: "Narrate your card in a way that's neither too obvious nor too cryptic — a game of imagination and storytelling.",
    tags: ["Imagination", "Family", "Art"],
    sections: {
      setup: [
        {
          text: "Deal 6 cards to each player; give each player voting tokens.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Place the scoring board in the center; each player picks a color meeple.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "The Storyteller chooses a card from their hand and gives a clue (word, phrase, sound, or gesture) without showing the card.",
          note: "The clue must be neither so obvious that everyone guesses correctly nor so obscure that nobody does.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Other players each choose 1 card from their hand that best matches the clue and play it face-down.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "All cards are shuffled and revealed; everyone votes for the Storyteller's card (Storyteller does not vote).",
          note: "",
          warning: "",
          subSteps: [
            { text: "Everyone or nobody guesses correctly: Storyteller scores 0, everyone else scores 2.", note: "", warning: "" },
            { text: "Some guess correctly: Storyteller and correct guessers score 3 each.", note: "", warning: "" },
            { text: "Any player whose card received votes earns 1 point per vote.", note: "", warning: "" },
          ],
        },
        {
          text: "Rotate the Storyteller role; the first player to reach 30 points wins.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  catan: {
    description: "Build roads, cities, and settlements on the island of Catan — trade resources and expand your empire to 10 points first.",
    tags: ["Board Game", "Strategy", "Trading"],
    sections: {
      setup: [
        {
          text: "Randomly arrange hexagonal terrain tiles to form the island and place number tokens on each land tile.",
          note: "5 terrain types: Forest, Pasture, Mountain, Field, and Hills.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Each player places 2 starting settlements and 2 roads at intersections of the hexagons.",
          note: "Settlements must be at least 2 roads apart from other settlements.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Roll 2 dice; all players with settlements adjacent to a hex matching the number collect resources.",
          note: "",
          warning: "Roll a 7: move the Robber; players holding more than 7 cards must discard half.",
          subSteps: [],
        },
        {
          text: "Trade resources with other players or the Bank, then build.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Road: 1 Lumber + 1 Brick.", note: "", warning: "" },
            { text: "Settlement: 1 Lumber + 1 Brick + 1 Wool + 1 Grain = 1 VP.", note: "", warning: "" },
            { text: "City: 3 Ore + 2 Grain = 2 VP (replaces a settlement).", note: "", warning: "" },
            { text: "Development Card: 1 Ore + 1 Wool + 1 Grain.", note: "", warning: "" },
          ],
        },
        {
          text: "The first player to reach 10 Victory Points wins immediately.",
          note: "Bonus VPs for Longest Road (2 VP) and Largest Army (2 VP).",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  clue: {
    name: "Clue (Cluedo)",
    description: "Deduce who did it, with what weapon, in which room — a classic mystery requiring sharp note-taking.",
    tags: ["Board Game", "Deduction", "Family"],
    sections: {
      setup: [
        {
          text: "Randomly draw 1 suspect, 1 weapon, and 1 room card and seal them in the secret envelope — this is the answer.",
          note: "No one may look.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Deal the remaining cards as evenly as possible to all players.",
          note: "Record your own cards in your detective notebook.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Roll the dice and move your token to rooms in the mansion.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "When in a room, make a 'Suggestion' — name a suspect, a weapon, and the current room.",
          note: "The next player must show you 1 matching card from their hand (if they have one).",
          warning: "",
          subSteps: [],
        },
        {
          text: "When confident, make an 'Accusation' — name the suspect, weapon, and room, then open the envelope.",
          note: "",
          warning: "A wrong Accusation eliminates you, but you must still answer others' Suggestions.",
          subSteps: [],
        },
      ],
    },
  },
  "king-of-tokyo": {
    description: "Be the monster who controls Tokyo, dealing damage and scoring points — roll dice, collect power cards, and survive.",
    tags: ["Board Game", "Dice", "Fun"],
    sections: {
      setup: [
        {
          text: "Each player picks a monster and receives a dashboard (starting 10 HP, 0 Stars).",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Place the Tokyo board in the center; reveal 3 Power Cards face-up.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Roll 6 dice — you may reroll any dice up to 2 more times (keep whichever dice you choose).",
          note: "",
          warning: "",
          subSteps: [
            { text: "Energy: gain 1 Energy token (used to buy Power Cards).", note: "", warning: "" },
            { text: "Heart: heal 1 HP (not usable while inside Tokyo).", note: "", warning: "" },
            { text: "Star: gain 1 Victory Point.", note: "", warning: "" },
            { text: "Claw: deal 1 damage — outside Tokyo hits the monster inside / inside Tokyo hits all monsters outside.", note: "", warning: "" },
            { text: "1, 2, 3: three matching dice of the same face scores that number + 1 per extra die.", note: "", warning: "" },
          ],
        },
        {
          text: "The monster in Tokyo cannot heal, but earns 1 Star each turn they stay inside.",
          note: "When attacked inside Tokyo, you may yield — the attacker enters Tokyo.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Win by reaching 20 Victory Points or being the last monster alive.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "7-wonders": {
    description: "Build an ancient civilization across 3 ages — draft cards for resources, science, and military to score the most points.",
    tags: ["Board Game", "Drafting", "Strategy"],
    sections: {
      setup: [
        {
          text: "Deal each player a Wonder Board and 3 coins.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Deal each player 7 Age I cards.",
          note: "Card count varies by player count.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Everyone simultaneously picks 1 card and passes the remainder in the direction indicated for that age.",
          note: "Ages I and III pass left; Age II passes right.",
          warning: "",
          subSteps: [
            { text: "Build the card: pay resources and place it in front of you.", note: "", warning: "" },
            { text: "Build a Wonder Stage: pay resources and tuck the card face-down under your Wonder Board.", note: "", warning: "" },
            { text: "Discard: receive 3 coins.", note: "", warning: "" },
          ],
        },
        {
          text: "When 2 cards remain, the turn ends; the final card is discarded without a coin reward.",
          note: "Play 3 Ages; each Age ends with military conflict against both neighbors.",
          warning: "",
          subSteps: [],
        },
        {
          text: "After Age III, tally all scoring categories; the highest total wins.",
          note: "Score from: coins, military, Wonder, blue cards, science, commerce, and guilds.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  azul: {
    description: "Draft tiles from factories to decorate the palace — complete rows and avoid waste.",
    tags: ["Board Game", "Abstract", "Strategy"],
    sections: {
      setup: [
        {
          text: "Place Factory Displays in the center based on player count.",
          note: "2 players: 5 factories / 3 players: 7 factories / 4 players: 9 factories.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Randomly place 4 tiles on each Factory Display.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Take all tiles of one chosen color from a Factory Display or the center.",
          note: "Remaining tiles from a Factory Display are moved to the center.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Place the tiles in a Pattern Line row on your board.",
          note: "A row may only hold one color; excess tiles spill onto the Floor Line.",
          warning: "Floor Line tiles deduct -1 to -3 points per tile.",
          subSteps: [],
        },
        {
          text: "When all factories and the center are empty: move completed Pattern Line tiles to the wall, score, then refill factories.",
          note: "",
          warning: "",
          subSteps: [
            { text: "If any player completes a full horizontal row on their wall, the game ends.", note: "", warning: "" },
            { text: "Bonus points: full row +2 / full column +7 / all 5 of one color +10.", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  "love-letter": {
    description: "Deliver your love letter to the Princess through the court — a tiny 16-card game packed with strategy.",
    tags: ["Cards", "Strategy", "Fast"],
    sections: {
      setup: [
        {
          text: "Shuffle 16 cards; remove 1 face-down (unknown) and deal 1 card to each player.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Draw 1 card and then play 1 of the 2 cards in your hand.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Guard (1): guess another player's card — if correct, they're eliminated.", note: "", warning: "" },
            { text: "Priest (2): secretly look at another player's hand.", note: "", warning: "" },
            { text: "Baron (3): compare hands with another player — lower card is eliminated.", note: "", warning: "" },
            { text: "Handmaid (4): protect yourself from other cards until your next turn.", note: "", warning: "" },
            { text: "Prince (5): force any player (including yourself) to discard and draw.", note: "", warning: "" },
            { text: "King (6): swap your hand with another player.", note: "", warning: "" },
            { text: "Countess (7): must be discarded if you also hold the King or Prince.", note: "", warning: "" },
            { text: "Princess (8): if forced to discard or play her — instant elimination.", note: "", warning: "" },
          ],
        },
        {
          text: "Round ends when the deck runs out or only one player remains — the player with the highest card wins.",
          note: "Win Tokens to win the game (2p = 7 tokens, 3p = 5, 4-6p = 4).",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  bang: {
    name: "Bang!",
    description: "The Sheriff must eliminate Outlaws and the Renegade before being taken down — a Wild West card game where secret roles keep everyone guessing.",
    tags: ["Cards", "Bluffing", "Roles"],
    sections: {
      setup: [
        {
          text: "Deal secret role cards: Sheriff (revealed), Deputy, Outlaw, Renegade.",
          note: "4p: Sheriff+Outlaw×2+Renegade / 5p: +Deputy / 6p: +Outlaw / 7p: +Deputy.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Deal each player a Character card and set HP accordingly.",
          note: "The Sheriff gains +1 HP.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Deal starting hand cards equal to each player's HP.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Draw 2 cards, play any number of cards from your hand, then discard down to your HP.",
          note: "",
          warning: "",
          subSteps: [
            { text: "BANG!: attack a player in range (once per turn unless you have a special weapon).", note: "", warning: "" },
            { text: "MISSED!: dodge another player's BANG!.", note: "", warning: "" },
            { text: "Beer: heal 1 HP (cannot be used when only 2 players remain).", note: "", warning: "" },
          ],
        },
        {
          text: "Win conditions by role:",
          note: "",
          warning: "",
          subSteps: [
            { text: "Sheriff + Deputies: eliminate all Outlaws and the Renegade.", note: "", warning: "" },
            { text: "Outlaws: eliminate the Sheriff.", note: "", warning: "" },
            { text: "Renegade: be the last player alive with the Sheriff, then finish them off.", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  "sheriff-of-nottingham": {
    description: "Smuggle goods past the Sheriff by bluffing — take turns as the Sheriff and catch cheating merchants.",
    tags: ["Board Game", "Bluffing", "Trading"],
    sections: {
      setup: [
        {
          text: "Deal starting coins and a merchant bag to each player.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Each player loads goods into their bag and declares what's inside (lying is allowed), then hands it to the Sheriff.",
          note: "Legal goods: Apple, Cheese, Bread, Chicken / Contraband: Pepper, Wine, Silk.",
          warning: "",
          subSteps: [],
        },
        {
          text: "The Sheriff decides whether to inspect or let each bag through.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Let through: player places bag contents on their merchant stand.", note: "", warning: "" },
            { text: "Inspect and caught lying: player pays a fine per contraband item.", note: "", warning: "" },
            { text: "Inspect and telling the truth: the Sheriff pays compensation.", note: "", warning: "" },
          ],
        },
        {
          text: "After 2 rounds per player, total goods value + coins; most wealth wins.",
          note: "The Sheriff with the highest or lowest total goods receives a bonus.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "pok-deng": {
    name: "Pok Deng",
    description: "Compete against the dealer by totaling the units digit of your cards — an 8 or 9 wins instantly; matching suits multiply your payout.",
    tags: ["Thai Cards", "Cards", "Social"],
    sections: {
      setup: [
        {
          text: "Choose 1 dealer; deal 2 cards to every player including the dealer.",
          note: "Uses a standard 52-card deck.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Sum your cards and keep only the units digit.",
          note: "J Q K = 0 / A = 1 / number cards at face value. Example: 7+8 = 15 → score 5.",
          warning: "",
          subSteps: [
            { text: "Pok: 2 cards totaling 8 or 9 — reveal immediately; no more drawing.", note: "", warning: "" },
            { text: "Score 0-5: may draw 1 more card / Score 6-7: stand.", note: "", warning: "" },
          ],
        },
        {
          text: "Dealer reveals and compares with each player one at a time; higher score wins.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Standard bet: pays 1×.", note: "", warning: "" },
            { text: "Deng 2 (2 suited cards): pays 2×.", note: "", warning: "" },
            { text: "Deng 3 (3 suited cards): pays 3×.", note: "", warning: "" },
            { text: "Tong (3 of a kind): beats all other hands; pays 5×.", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  "9k": {
    name: "9K (Gao Ke)",
    description: "Compete with 2 cards against others — closest units digit to 9 wins; pairs beat all regular hands.",
    tags: ["Thai Cards", "Cards", "Social"],
    sections: {
      setup: [
        {
          text: "Choose a dealer; everyone bets, then receives 2 cards.",
          note: "Uses 40 cards (remove J Q K) or a full 52-card deck.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Sum your 2 cards; keep the units digit — closest to 9 wins.",
          note: "Example: 6+7 = 13 → score 3.",
          warning: "",
          subSteps: [
            { text: "Pair (two same-ranked cards): beats any non-pair hand.", note: "", warning: "" },
            { text: "Tied scores: higher suit wins (Spades > Clubs > Hearts > Diamonds).", note: "", warning: "" },
          ],
        },
        {
          text: "The player with the highest score wins the bet; rotate the dealer or the winner becomes the next dealer.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  dummy: {
    name: "Dummy (Thai Rummy)",
    description: "Organize your hand into Sequences and Sets, then discard everything — a Thai card game requiring strategy.",
    tags: ["Thai Cards", "Cards", "Strategy"],
    sections: {
      setup: [
        {
          text: "Shuffle 2 standard decks (104 cards including 2 Jokers); deal 13 cards to each player.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Flip the top card face-up as the discard pile; the remainder is the draw pile.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "On your turn, draw from the draw pile or take the top discard.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Organize your hand into sets and discard 1 card.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Sequence: 3 or more consecutive cards of the same suit.", note: "", warning: "" },
            { text: "Set: 3–4 cards of the same rank, different suits.", note: "", warning: "" },
            { text: "Joker: acts as any card in a Sequence or Set.", note: "", warning: "" },
          ],
        },
        {
          text: "When your entire hand forms valid sets, declare 'Knock' to win the round.",
          note: "Penalty points are counted from unmatched cards remaining in losers' hands.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  khang: {
    name: "Khang (Thai Mahjong Card Game)",
    description: "Complete your hand first with 3 Sequences + 1 Pair — declare 'Khang' for 4 of a kind to gain a strategic advantage.",
    tags: ["Thai Cards", "Cards", "Strategy"],
    sections: {
      setup: [
        {
          text: "Shuffle a standard deck; deal 13 cards to each player and place the draw pile.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Draw from the pile or claim a discard, then discard 1 card. Goal: 3 Sequences + 1 Pair.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Khang (Kong): 4 identical cards — declare 'Khang' and draw a bonus card.", note: "", warning: "" },
            { text: "Pong: 3 identical cards — may be claimed from the discard to form a set.", note: "", warning: "" },
          ],
        },
        {
          text: "The first player to complete their hand declares 'Hu' (win) and wins the round.",
          note: "Score from remaining cards in losers' hands.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  poker: {
    name: "Poker (Texas Hold'em)",
    description: "Bet on your 2 hole cards + 5 community cards — make the best 5-card hand or bluff opponents into folding.",
    tags: ["Cards", "Strategy", "Betting"],
    sections: {
      setup: [
        {
          text: "Designate the Dealer (D button), Small Blind, and Big Blind; both blinds post mandatory bets.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Deal 2 face-down Hole Cards to each player.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Pre-Flop: players look at their hole cards and bet (Call / Raise / Fold).",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Flop: reveal 3 community cards — second betting round.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Turn: reveal 1 more community card — third betting round.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "River: reveal the final community card — last betting round.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Showdown: reveal hands; best 5-card combination wins the pot.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Royal Flush > Straight Flush > Four of a Kind > Full House > Flush.", note: "", warning: "" },
            { text: "Straight > Three of a Kind > Two Pair > One Pair > High Card.", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  blackjack: {
    name: "Blackjack (21)",
    description: "Get your card total as close to 21 as possible without going over — beat the dealer or wait for them to bust.",
    tags: ["Cards", "Betting", "Family"],
    sections: {
      setup: [
        {
          text: "Choose 1 dealer; all players place their bets.",
          note: "A = 1 or 11 / J Q K = 10.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Deal 2 cards to everyone — players see all their cards; dealer shows 1.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Players choose Hit (draw) or Stand (stop) in turn.",
          note: "",
          warning: "Exceed 21 (Bust) — instant loss.",
          subSteps: [
            { text: "Double Down: double your bet and draw exactly 1 more card.", note: "", warning: "" },
            { text: "Split: a matching pair may be split into 2 hands with an additional bet.", note: "", warning: "" },
            { text: "Blackjack (A + 10-value card): win immediately at 3:2, unless the dealer also has Blackjack.", note: "", warning: "" },
          ],
        },
        {
          text: "Dealer hits until reaching at least 17, then compares with all players.",
          note: "A player closer to 21 than the dealer (without busting) wins.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  rummy: {
    description: "Organize your hand into Runs or Sets and discard everything before your opponents.",
    tags: ["Cards", "Strategy", "Family"],
    sections: {
      setup: [
        {
          text: "Deal cards by player count: 2 players = 10 cards, 3-4 players = 7 cards, 5-6 players = 6 cards.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Place remaining cards as the draw pile; flip 1 card face-up as the discard pile.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Draw 1 card from either the draw pile or the top of the discard pile.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Lay down any completed Melds (matched sets) to the table if you have them.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Set: 3–4 same-ranked cards of different suits.", note: "", warning: "" },
            { text: "Run: 3 or more consecutive cards of the same suit.", note: "", warning: "" },
          ],
        },
        {
          text: "Discard 1 card — the first player to lay down all their cards wins the round.",
          note: "Score remaining cards in losers' hands; accumulate to the agreed target (usually 100 points).",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "go-fish": {
    description: "Collect as many 4-card Books as you can — ask opponents for cards; if they don't have one, Go Fish!",
    tags: ["Cards", "Family", "Children"],
    sections: {
      setup: [
        {
          text: "Deal by player count: 2-3 players = 7 cards each, 4+ players = 5 cards each.",
          note: "Remaining cards form the 'pond' in the center.",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "On your turn, ask any player: 'Do you have any [rank]?'",
          note: "You must hold at least 1 card of that rank before asking.",
          warning: "",
          subSteps: [
            { text: "If yes: they must hand over ALL cards of that rank; you may ask again.", note: "", warning: "" },
            { text: "If no: they say 'Go Fish!' — draw 1 card from the pond and your turn ends.", note: "", warning: "" },
          ],
        },
        {
          text: "When you complete a Book (all 4 of a rank), place it face-up and continue.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Game ends when all hands and the pond are empty; the player with the most Books wins.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "old-maid": {
    name: "Old Maid",
    description: "Pair up all your cards before the game ends — don't be the last one holding the Old Maid.",
    tags: ["Cards", "Family", "Children"],
    sections: {
      setup: [
        {
          text: "Remove 1 black Queen (so red and black Queens are unequal); deal all remaining cards to players.",
          note: "Dedicated Old Maid decks are also available.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Before starting, all players discard any pairs (same rank, different color) from their hand.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Draw 1 card face-down from the player to your left; if it forms a pair, discard the pair.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Play continues until everyone has emptied their hand — the player left holding the Old Maid loses.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  snap: {
    description: "Slap the pile first when two matching cards appear on top — lightning reflexes win this game.",
    tags: ["Cards", "Reflexes", "Children"],
    sections: {
      setup: [
        {
          text: "Deal the entire deck as evenly as possible; each player stacks their cards face-down.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Players take turns flipping the top card from their pile onto a central pile.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "When the top two central cards match, the first player to shout 'Snap!' and slap the pile takes all central cards.",
          note: "",
          warning: "A wrong Snap call means giving 1 card to every other player.",
          subSteps: [],
        },
        {
          text: "The player who collects all cards wins; running out of cards means elimination.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  war: {
    description: "A head-to-head card battle — flip simultaneously; higher card takes both. Collect the whole deck to win.",
    tags: ["Cards", "Children", "Easy"],
    sections: {
      setup: [
        {
          text: "Deal half the deck to each player; each holds their stack face-down.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Both players flip the top card simultaneously; the higher card wins both.",
          note: "Rank order: 2 < 3 < … < 10 < J < Q < K < A.",
          warning: "",
          subSteps: [],
        },
        {
          text: "Tie (War!): each player places 3 cards face-down then flips 1; higher flip takes all.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "The player who collects all 52 cards wins.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  "crazy-eights": {
    description: "Discard your hand before anyone else — match by number or suit, and use 8s to change the suit at will.",
    tags: ["Cards", "Family", "All Ages"],
    sections: {
      setup: [
        {
          text: "Deal 5-8 cards to each player (adjust for group size); place the remaining deck as a draw pile and flip 1 card face-up.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Play a card matching the suit or rank of the top discard.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Eight (8): may always be played; name a new suit for the next player to follow.", note: "", warning: "" },
            { text: "No playable card: draw until you get one or the pile runs out.", note: "", warning: "" },
          ],
        },
        {
          text: "First player to empty their hand wins — score remaining cards in opponents' hands.",
          note: "8 = 50 pts / J Q K = 10 pts / A = 1 pt / number cards at face value.",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  hearts: {
    description: "Avoid hearts and the Queen of Spades — dodge penalty points or attempt a daring Shoot the Moon.",
    tags: ["Cards", "Strategy", "Classic"],
    sections: {
      setup: [
        {
          text: "Deal all 52 cards to 4 players, 13 each.",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Each player passes 3 cards to another player (direction rotates each round: left / right / across / keep).",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "The player with 2♣ leads first; players must follow suit if possible. Highest card of the led suit wins the trick.",
          note: "Hearts may not be led until a Heart has been played on a previous trick (Heart Breaking).",
          warning: "",
          subSteps: [],
        },
        {
          text: "After all tricks, count penalty points: each Heart = 1 pt / Q♠ = 13 pts.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Shoot the Moon: collect ALL Hearts + Q♠ — you score 0 and all others score +26.", note: "", warning: "" },
          ],
        },
        {
          text: "Game ends when a player reaches 100 points — the player with the lowest score wins.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  spades: {
    description: "Partner up 2-vs-2 and bid how many tricks you'll win — spades are always trump; meet your bid to score.",
    tags: ["Cards", "Team", "Strategy"],
    sections: {
      setup: [
        {
          text: "Form 2 teams of 2; partners sit across from each other. Deal all 52 cards, 13 per player.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Each player bids how many tricks they expect to win; a team's combined bid is their target.",
          note: "",
          warning: "",
          subSteps: [
            { text: "Nil Bid (0): win no tricks at all for +100 pts; taking even 1 trick costs -100 pts.", note: "", warning: "" },
          ],
        },
        {
          text: "Follow the led suit if possible — Spades (♠) are always trump and beat every other suit.",
          note: "Highest card of the led suit (or highest Spade) wins the trick.",
          warning: "",
          subSteps: [],
        },
        {
          text: "A team that meets or exceeds its bid earns 10 points per bid trick.",
          note: "Tricks won above the bid are 'Bags' — every 10 Bags deducts 100 points.",
          warning: "Failing to meet the bid costs 10 points per bid trick.",
          subSteps: [],
        },
        {
          text: "The first team to reach 500 points wins.",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
};
