import type { FinderBoard } from "@/features/game/stores/actions/fetchGame";
import { removeDiacritics } from "@/utils/words";
import { getBoardWithWordInRow } from "../utils/get-board-with-word-in-row";

export type GetValidPartialPartialBoardsParams = {
  horizontalWords: string[];
  boardStartingWith?: string;
};

export const getValidPartialPartialBoards = ({
  horizontalWords,
  boardStartingWith = "",
}: GetValidPartialPartialBoardsParams): FinderBoard[] => {
  const boardStartingWithForFilter = removeDiacritics(boardStartingWith);

  return horizontalWords
    .filter((word) => {
      return (
        boardStartingWith === "" ||
        removeDiacritics(word).startsWith(boardStartingWithForFilter)
      );
    })
    .map((word) =>
      getBoardWithWordInRow({
        board: [],
        word,
        row: 0,
      })
    );
};
