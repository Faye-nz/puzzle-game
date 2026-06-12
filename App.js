import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Button,
} from "react-native";

const SOLVED = [
  1, 2, 3,
  4, 5, 6,
  7, 8, null,
];

export default function App() {
  const [board, setBoard] = useState([
    1, 2, 3,
    4, 5, 6,
    7, null, 8,
  ]);

  const [moves, setMoves] = useState(0);

  function canMove(index) {
    const empty = board.indexOf(null);

    const row1 = Math.floor(index / 3);
    const col1 = index % 3;

    const row2 = Math.floor(empty / 3);
    const col2 = empty % 3;

    return (
      Math.abs(row1 - row2) +
      Math.abs(col1 - col2) ===
      1
    );
  }

  function moveTile(index) {
    if (!canMove(index)) return;

    const empty = board.indexOf(null);

    const newBoard = [...board];

    newBoard[empty] = newBoard[index];
    newBoard[index] = null;

    setBoard(newBoard);
    setMoves(moves + 1);
  }

  function shuffle() {
    let arr = [...SOLVED];

    for (let i = 0; i < 100; i++) {
      const empty = arr.indexOf(null);

      const possible = [];

      const row = Math.floor(empty / 3);
      const col = empty % 3;

      if (row > 0) possible.push(empty - 3);
      if (row < 2) possible.push(empty + 3);
      if (col > 0) possible.push(empty - 1);
      if (col < 2) possible.push(empty + 1);

      const random =
        possible[
          Math.floor(Math.random() * possible.length)
        ];

      [arr[empty], arr[random]] = [
        arr[random],
        arr[empty],
      ];
    }

    setBoard(arr);
    setMoves(0);
  }

  function reset() {
    setBoard(SOLVED);
    setMoves(0);
  }

  function isSolved() {
    for (let i = 0; i < SOLVED.length; i++) {
      if (board[i] !== SOLVED[i]) {
        return false;
      }
    }
    return true;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Sliding Puzzle
      </Text>

      <Text style={styles.moves}>
        Moves: {moves}
      </Text>

      <View style={styles.grid}>
        {board.map((tile, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => moveTile(index)}
            style={[
              styles.tile,
              tile === null && styles.emptyTile,
            ]}
          >
            {tile !== null && (
              <Text style={styles.tileText}>
                {tile}
              </Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {isSolved() && (
        <Text style={styles.win}>
          🎉 You Win!
        </Text>
      )}

      <View style={styles.buttons}>
        <Button
          title="Shuffle"
          onPress={shuffle}
        />
      </View>

      <View style={styles.buttons}>
        <Button
          title="Reset"
          onPress={reset}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },

  moves: {
    fontSize: 20,
    marginBottom: 20,
  },

  grid: {
    width: 300,
    height: 300,
    flexDirection: "row",
    flexWrap: "wrap",
  },

  tile: {
    width: 100,
    height: 100,
    borderWidth: 1,
    borderColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4a90e2",
  },

  emptyTile: {
    backgroundColor: "#ddd",
  },

  tileText: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
  },

  win: {
    marginTop: 20,
    fontSize: 28,
    color: "green",
    fontWeight: "bold",
  },

  buttons: {
    marginTop: 15,
    width: 200,
  },
});