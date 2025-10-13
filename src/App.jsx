import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Entry from './components/Entry'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <Header />
      <Entry />
      <Contact name="hello" phone="49238492849234"  />
      <Contact name="Hai" phone="423213123" />
      <Contact name="sdfasd"  phone="123213123123"/>
      <Contact name="sadad" phone="82409240234" />
      <Contact name="odasdsad"  phone="2131231233"/>
      <Contact name="hdasdasd" phone="424289081023"/>
    </>
  )
}

export default App
