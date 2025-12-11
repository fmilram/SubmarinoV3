import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";

type GameScreenRouteProp = RouteProp<RootStackParamList, "GameScreen">;

type Props = {
  route: GameScreenRouteProp;
};

type Cell = {
  clicked: boolean;
  rastroTurns: number;
};

type Position = {
  row: number;
  col: number;
};

const GameScreen = ({ route }: Props) => {
  const { boardSize } = route.params;

  const [board, setBoard] = useState<Cell[][]>(
    Array(boardSize)
      .fill(null)
      .map(() =>
        Array(boardSize)
          .fill(null)
          .map(() => ({ clicked: false, rastroTurns: 0 }))
      )
  );

  const [submarinePos, setSubmarinePos] = useState<Position>({
    row: Math.floor(Math.random() * boardSize),
    col: Math.floor(Math.random() * boardSize),
  });

  const [gameState, setGameState] = useState<"playing" | "finished">("playing");
  const [turns, setTurns] = useState(0);

  const getCrossPositions = (subPos: Position, size: number): Position[] => {
    const positions = [
      { row: subPos.row, col: subPos.col },
      { row: subPos.row - 1, col: subPos.col },
      { row: subPos.row + 1, col: subPos.col },
      { row: subPos.row, col: subPos.col - 1 },
      { row: subPos.row, col: subPos.col + 1 },
    ];

    return positions.filter(
      (p) => p.row >= 0 && p.row < size && p.col >= 0 && p.col < size
    );
  };

  const moveSubmarine = () => {
    const directions = [
      { row: -1, col: 0 },
      { row: 1, col: 0 },
      { row: 0, col: -1 },
      { row: 0, col: 1 },
    ];

    const validMoves = directions
      .map((d) => ({
        row: submarinePos.row + d.row,
        col: submarinePos.col + d.col,
      }))
      .filter(
        (pos) =>
          pos.row >= 0 &&
          pos.row < boardSize &&
          pos.col >= 0 &&
          pos.col < boardSize
      );

    const nextPos = validMoves[Math.floor(Math.random() * validMoves.length)];
    setSubmarinePos(nextPos);
  };

  const handleCellPress = (row: number, col: number) => {
    if (gameState === "finished") return;

    setTurns(turns + 1);

    if (row === submarinePos.row && col === submarinePos.col) {
      setGameState("finished");
      Alert.alert(
        "¡Felicidades!",
        `¡Has encontrado el submarino en ${turns + 1} turnos!`
      );
      return;
    }

    const crossPositions = getCrossPositions(submarinePos, boardSize);
    const isInCross = crossPositions.some(
      (p) => p.row === row && p.col === col
    );

    const newBoard = board.map((r, rIdx) =>
      r.map((c, cIdx) => {
        if (rIdx === row && cIdx === col) {
          return {
            clicked: true,
            rastroTurns: isInCross ? 3 : 0,
          };
        }

        if (c.rastroTurns && c.rastroTurns > 0) {
          return { ...c, rastroTurns: c.rastroTurns - 1 };
        }
        return c;
      })
    );

    setBoard(newBoard);

    moveSubmarine();
  };

  const renderCell = (cell: Cell, row: number, col: number) => {
    let backgroundColor = "rgba(136, 203, 255, 1)";

    if (cell.rastroTurns > 0) backgroundColor = "orange";
    else if (cell.clicked) backgroundColor = "#465cffff";

    if (
      gameState === "finished" &&
      row === submarinePos.row &&
      col === submarinePos.col
    ) {
      backgroundColor = "red";
    }

    return (
      <TouchableOpacity
        key={`${row}-${col}`}
        style={[styles.cell, { backgroundColor }]}
        onPress={() => handleCellPress(row, col)}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Turnos: {turns}</Text>
      <View style={styles.board}>
        {board.map((row, rowIdx) => (
          <View key={rowIdx} style={styles.row}>
            {row.map((cell, colIdx) => renderCell(cell, rowIdx, colIdx))}
          </View>
        ))}
      </View>
      {gameState === "finished" && (
        <Text style={styles.finishedText}>¡Juego terminado!</Text>
      )}
    </View>
  );
};

export default GameScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 18,
    marginBottom: 20,
  },
  board: {},
  row: {
    flexDirection: "row",
  },
  cell: {
    width: 40,
    height: 40,
    margin: 2,
    borderWidth: 1,
    borderColor: "#000",
  },
  finishedText: {
    marginTop: 20,
    fontSize: 18,
    color: "green",
  },
});
