import React from "react"
import {languages} from "./languages"
import {useState} from "react"

export default function AssemblyEndgame(){
  const [currentWord, setCurrentWord] =useState("react")

  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  const languageElements = languages.map (lang => {
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color
    }
    return (
      <span 
        className="chip" 
        style={styles}
        key={lang.id} //lang.name
      >
        {lang.name}
      </span>
    )
  })

  const letterElements = currentWord.split("").map(letter => (
    <span>{letter.toUpperCase()}</span>
  )) 

  const keyboardElements = alphabet.split("").map(letter => (
    <button key={letter}>{letter.toUpperCase()}</button>
  ))

  return(
    <main>
      <header>
        <h1>Assembly Endgame Project</h1>
        <p>Guess the word within 8 attempts to keep the programming world safe from assembly!</p>
      </header>
      <section className="game-status">
        <h2>You win!</h2>
        <p>Well Done!</p>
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
        <button type="button">New Game</button>
      </section>
    </main>
  )
}