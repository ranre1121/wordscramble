import { useState, useEffect } from "react";
import { words } from "./words";
import check from "./assets/check.svg";

import "./App.css";

function randomWord(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

function scramble(s: string): string {
  const chars: string[] = s.split("");
  while (true) {
    const scrambled = chars.sort(() => 0.5 - Math.random()).join("");
    if (scrambled !== s) {
      s = scrambled;
      break;
    }
  }
  return s;
}

function App() {
  const [word, setWord] = useState<string>("");
  const [scrambled, setScrambled] = useState<string>("");
  const [streak, setStreak] = useState<number>(0);
  const [val, setVal] = useState<string>("");
  const [used, setUsed] = useState<string[]>([]);
  const [won, setWon] = useState<boolean | undefined>(undefined);
  const [refresh, setRefresh] = useState<number>(0);
  const [biggest, setBiggest] = useState<number>(0);

  useEffect(() => {
    const newWord: string = randomWord(words);
    if (used.length >= 1 && streak === 0) return;
    if (!used.includes(newWord)) {
      setWord(newWord);
    } else {
      setRefresh((r) => r + 1);
    }

    if (streak > biggest) {
      setBiggest(streak);
    }
  }, [streak, refresh]);

  useEffect(() => {
    if (used.sort().join(",") === words.sort().join(",")) {
      setWon(true);
      return;
    }
  }, [used]);

  useEffect(() => {
    if (word) {
      setScrambled(scramble(word));
    }
  }, [word]);

  const handleEnter = (): void => {
    if (val.length !== word.length) return;
    if (val !== word) {
      setStreak(0);
    } else {
      setStreak(streak + 1);
      setUsed((prev) => [...prev, val]);
    }

    setVal("");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (e.target.value !== "") {
      if (
        e.target.value.length > word.length ||
        !e.target.value[e.target.value.length - 1].match(/[a-z]/i)
      )
        return;
    }
    setVal(e.target.value);
  };

  return (
    <div className="h-full w-full gap-5 flex flex-col items-center justify-center text-2xl">
      {!won && (
        <div className="absolute top-0 left-2">
          <p>Current streak: {streak}</p>
          <p>Biggest streak: {biggest}</p>
        </div>
      )}
      {won ? (
        <div className="flex flex-col items-center">
          <p>You won! No more words left</p>
          <p>Your biggest streak: {biggest}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-center">
            <p>Scrambled word:</p>
            <div className="bg-gradient-to-r from-violet-300 relative to-violet-400 bg-clip-text text-transparent">
              <p className="text-4xl">{scrambled}</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <p>Your guess:</p>
            <div className="flex items-center gap-2 relative">
              <input
                type="text"
                value={val}
                onChange={(e) => handleInputChange(e)}
                className="outline-none w-[200px] px-2 py-1 text-center border-gray-400 border-2 rounded-3xl"
              />
              <img
                src={check}
                className="h-5 w-5 absolute -right-7 cursor-pointer"
                onClick={handleEnter}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
