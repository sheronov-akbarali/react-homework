import { useState } from 'react'
import './App.css'

function Counter() {
	const [count, setCount] = useState(0)

	const increment = () => {
		setCount(prevCount => prevCount + 1)
	}

	const decrement = () => {
		setCount(prevCount => (prevCount > 0 ? prevCount - 1 : 0))
	}

	return (
		<div className='counter-container'>
			<h2>Counter Application</h2>
			<p className='count-display'>Count {count}</p>
			<div className='counter-buttons'>
				<button onClick={increment}>+</button>
				<button onClick={decrement}>-</button>
			</div>
		</div>
	)
}

function UserCard({ name, age, occupation }) {
	return (
		<div className='user-card'>
			<h3>{name}</h3>
			<p>
				<strong>Yosh</strong> {age}
			</p>
			<p>
				<strong>Kasb</strong> {occupation}
			</p>
		</div>
	)
}

function BackgroundColorChanger() {
	const [backgroundColor, setBackgroundColor] = useState('white')

	const changeColor = color => {
		setBackgroundColor(color)
		document.body.style.backgroundColor = color
	}

	return (
		<div className='color-changer-container'>
			<h2>Background Color Changer</h2>
			<div className='color-buttons'>
				<button onClick={() => changeColor('red')}>Red</button>
				<button onClick={() => changeColor('blue')}>Blue</button>
				<button onClick={() => changeColor('green')}>Green</button>
				<button onClick={() => changeColor('white')}>White</button>
				<button onClick={() => changeColor('black')}>black</button>
			</div>
			<p>Current Background: {backgroundColor}</p>
		</div>
	)
}

function ShowHideText() {
	const [isVisible, setIsVisible] = useState(true)
	const text = 'React juda qiziqarli library'

	return (
		<div className='show-hide-container'>
			<h2>Show / Hide Text</h2>
			<div className='show-hide-buttons'>
				<button onClick={() => setIsVisible(true)}>Show</button>
				<button onClick={() => setIsVisible(false)}>Hide</button>
			</div>
			{isVisible && <p className='toggle-text'>{text}</p>}
		</div>
	)
}

function App() {
	return (
		<div className='App'>
			<h1>React Home Work Tasks</h1>

			<section>
				<Counter />
			</section>

			<section>
				<h2>User Card Component</h2>
				<div className='user-cards-grid'>
					<UserCard name='Ali' age='22 yosh' occupation='Frontend Developer' />
					<UserCard name='Firdavs' age='21 yosh' occupation='Backend Developer' />
					<UserCard name='Akbarali' age='18 yosh' occupation='Full Stack Developer' />
				</div>
			</section>

			<section>
				<BackgroundColorChanger />
			</section>

			<section>
				<ShowHideText />
			</section>
		</div>
	)
}

export default App
