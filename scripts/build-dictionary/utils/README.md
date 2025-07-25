What does this script do? [TODO]

# Division by length

The game board has a fixed grid size, so a 5x6 board requires words of length 5 and 6.
The first step is to divide the dictionary by word length.

## In the future

In [Diffle](https://github.com/Deykun/diffle-lang), the word length is dynamic, and the dictionary is divided into chunks based on the first three letters.

For example, to check if the Polish word "łódka" exists, we normalize "łódka" to "lodka", strip it to the first three characters, fetch `chunk-lod.json`, and check if "łódka" is inside the array.

A similar approach could be used here **if needed**. However, since the majority of boards in PIONLE are quite small, we might be able to download and work with all 65,000 Polish words of six characters and 28,000 of five characters without chunking.
