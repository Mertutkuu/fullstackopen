import { useState } from "react";

const Header = ({ text }) => <h2>{text}</h2>;
const Button = ({ text, onClick }) => <button onClick={onClick}>{text}</button>;
const Display = ({ text, value }) => (
  <p>
    {text} {value}
  </p>
);
const Statistics = (props) => {
  return props.count === 0 ? <p>No feedback given</p> : (
    <>
      <Display text="good" value={props.good} />
      <Display text="neutral" value={props.neutral} />
      <Display text="bad" value={props.bad} />
      <Display text="all" value={props.count} />
      <Display text="average" value={props.avg} />
      <Display text="positive" value={props.positive + "%"} />
    </>
  );
};
const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);
  const count = good + neutral + bad;
  const avg = count === 0 ? 0 : (good - bad) / count;
  const positive = count === 0 ? 0 : (good / count) * 100;
  return (
    <div>
      <Header text="Give Feedback" />
      <Button
        text="good"
        onClick={() => {
          setGood(good + 1);
        }}
      />
      <Button
        text="neutral"
        onClick={() => {
          setNeutral(neutral + 1);
        }}
      />
      <Button
        text="bad"
        onClick={() => {
          setBad(bad + 1);
        }}
      />
      <Header text="Statistics" />
      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
        count={count}
        average={avg}
        positive={positive}
      />
    </div>
  );
};

export default App;
