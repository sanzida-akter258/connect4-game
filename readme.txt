Connect 4 Game

Description
This project implements a two-player Connect 4 game using only HTML, CSS, and client-side JavaScript.
Two players sitting side-by-side take turns clicking a column to drop their game piece.
The first player to connect four pieces horizontally, vertically, or diagonally wins the game.

Tools:
1. HTML
2. CSS
3. Vanilla JavaScript (no frameworks or external libraries)

Game Mechanics
- Two-player turn-taking system
- Players alternate turns placing pieces
- Pieces fall to the lowest available position in the selected column
- Win detection for horizontal, vertical, and diagonal connections
- Draw detection when the board is full
- Reset button to restart the game

Events Used
- click: used to place a game piece in a column
- mouseover: highlights the column when the mouse is over it
- mouseout: removes the column highlight
- DOMContentLoaded: initializes the game when the page loads

DOM Manipulation
JavaScript dynamically builds and updates the game board by creating and removing DOM elements.
Each time a move is made, the board is re-rendered based on the game state stored in a JavaScript array.

Text Updates
JavaScript updates the status message to show:
- whose turn it is
- when a player wins
- when the game ends in a draw

Dynamic Styling
JavaScript dynamically changes CSS classes to:
- highlight hovered columns
- animate game pieces when they drop
- highlight the winning pieces

Animation
The game includes CSS animations such as:
- piece drop animation when a piece is placed
- glow animation for the winning pieces

References
https://www.cbc.ca/kids/games/play/connect-4
--------------------------------------------
This website is used to understand the machanism and the concept of the game.