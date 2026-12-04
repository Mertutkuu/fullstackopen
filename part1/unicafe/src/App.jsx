import { useState } from "react";

const Header = ({ text }) => <h2>{text}</h2>;
const Button = ({ text, onClick }) => <button onClick={onClick}>{text}</button>;
const StatisticLine = ({ text, value }) => (
  <tr>
    <td>{text}</td> 
    <td> {value}</td>
  </tr>
);
const Statistics = (props) => {
  return props.count === 0 ? (
    <p>No feedback given</p>
  ) : (
    <table>
      <tbody>
        
        <StatisticLine text="good" value={props.good} />
        <StatisticLine text="neutral" value={props.neutral} />
        <StatisticLine text="bad" value={props.bad} />
        <StatisticLine text="all" value={props.count} />
        <StatisticLine text="average" value={props.average} />
        <StatisticLine text="positive" value={props.positive + "%"} />
      </tbody>
    </table>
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
