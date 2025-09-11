import React from "react"
import {languages} from "./languages"
import clsx from "clsx"
import {useState} from "react"

export default function AssemblyEndgame(){
  //state values
  const [currentWord, setCurrentWord] =useState("react")
  const [guessedLetters, setGuessedLetters] = useState ([]) 

  //derived values
  const wrongGuessCount = 
    guessedLetters.filter(letter => !currentWord.includes(letter)).length
  const isGameWon = 
    currentWord.split("").every(letter => guessedLetters.includes(letter))
  const isGameLost = wrongGuessCount >= languages.length - 1
  const isGameOver = isGameWon || isGameLost

  //static values
  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  function addGuessedLetter(letter){
    setGuessedLetters(prevLetters => prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter]
      //js api
      // const letterSet = new Set(prevLetters)
      // letterSet.add(letter)
      // return Array.from(letterSet)
    )
  }

  const languageElements = languages.map ((lang, index) => {
    const isLanguageLost = index < wrongGuessCount
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color
    }
    const className = clsx("chip", isLanguageLost && "lost")
    return (
      <span 
        className={className} 
        style={styles}
        key={lang.id} //lang.name
      >
        {lang.name}
      </span>
    )
  })

  const letterElements = currentWord.split("").map((letter, index) => (
    <span key={index}>
      {guessedLetters.includes(letter)? letter.toUpperCase() : ""}
    </span>
  )) 

  const keyboardElements = alphabet.split("").map(letter => {
    const isGuessed = guessedLetters.includes(letter)
    const isCorrect = isGuessed && currentWord.includes(letter)
    const isWrong = isGuessed && !currentWord.includes(letter)
    const className = clsx({
      correct: isCorrect,
      wrong: isWrong
    })

    return (
      <button 
        className={className}
        key={letter} 
        onClick={() => addGuessedLetter(letter)}
      >
        {letter.toUpperCase()}
      </button>
    )
  })

  const gameStatusClass = clsx("game-status",{ 
    won: isGameWon,
    lost: isGameLost
  })

  return (
    <main>
      <header>
        <h1>Assembly Endgame Project</h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe from assembly!
        </p>
      </header>

      <section className={gameStatusClass}>
        {isGameOver && (
          isGameWon ? (
            <>
              <h2>You win!</h2>
              <p>Well Done!</p>
            </>
          ) : (
            <>
              <h2>Game Over!</h2>
              <p>You lose! Better start learning Assembly!</p>
            </>
          )
        )}
      </section>

      <section className="language-chips">
        {languageElements}
      </section>

      <section className="word">
        {letterElements}
      </section>

      <section className="keyboard">
        {keyboardElements}
      </section>

      <section className="new-game">
        {isGameOver && <button type="button">New Game</button>}
      </section>
    </main>
  )
}