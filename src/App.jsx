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
      <Contact name="hello" phone="49238492849234" Contact="hello contact" />
      <Contact name="Hai" phone="423213123"Contact="hai contact" />
      <Contact name="sdfasd"  phone="123213123123"Contact="hesdasdy contact"/>
      <Contact name="sadad" phone="82409240234" Contact="hesadasdy contact"/>
      <Contact name="odasdsad"  phone="2131231233" Contact="hedsaday contact"/>
      <Contact name="hdasdasd" phone="424289081023" Contact="hey contact"/>
    </>
  )
}

export default App
