// import React, { Component } from "react";

// export default class Function extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       time: new Date().toLocaleTimeString(),
//     };
//   }

//   componentDidMount() {
    // Update time every second
//     this.timerID = setInterval(() => {
//       this.setState({
//         time: new Date().toLocaleTimeString(),
//       });
//     }, 1000);
//   }

//   componentWillUnmount() {
    // Clear timer to prevent memory leaks
//     clearInterval(this.timerID);
//   }

//   render() {
//     const { time } = this.state;
//     return (
//       <div
//         style={{
//           textAlign: "center",
//           fontSize: "20px",
//           padding: "178px 0",
//         }}
//       >
//         <p>The current time is: {time}</p>
//       </div>
//     );
//   }
// }

import { Component } from 'react';

export default class ClassTime extends Component {
    state = { time: new Date().toLocaleTimeString() };

    componentDidMount() {
        this.timer = setInterval(() => {
            this.setState({ time: new Date().toLocaleTimeString() });
        }, 1000); // Update time every second
    }
    

    componentWillUnmount() {
        clearInterval(this.timer); // Clear the timer when component unmounts
    }

    componentDidUpdate() {
        console.log('Component updated at', new Date().toLocaleTimeString());
    }// Error boundary method

    componentDidCatch(error, info) {
        console.error('Error caught in ClassTime:', error, info);
    }// Render method to display the current time
    render() {
        return (
            <div
                style={{
                    textAlign: "center",
                    fontSize: "20px",
                    padding: "10px 0",
                }}
            >
                <p>The current time is: {this.state.time}</p>
            </div>
        );
    }
}