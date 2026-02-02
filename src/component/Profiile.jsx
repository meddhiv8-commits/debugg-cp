import { Component } from "react";
import { Button, Card } from "react-bootstrap";


export default class Person extends Component {
    constructor(props) {
        super(props);
        this.state = {
          person: {
            fullName: "cristiano Ronaldo",
            yearsOld: 39,
            bio: "Cristiano Ronaldo dos Santos Aveiro (CR7), born Feb 5, 1985, is a Portuguese forward and captain for Al-Nassr and Portugal, widely considered one of football's greatest ever. With 5 Ballon d'Ors, 5 Champions Leagues, and a record 900+ career goals, he is a decorated icon known for his immense dedication. ",
            imgSrc:
              "https://upload.wikimedia.org/wikipedia/commons/6/67/Cristiano_Ronaldo_2275_%28cropped%29.jpg",
            profession: "Footballer",
          },
           time : 0
        };
       
    }

  componentDidMount() {
setInterval(() => { this.setState({time : this.state.time + 1}) }, 1000);
    }

  render() {
    let thisYear = new Date().getFullYear();
    // console.log(thisYear)
    return (
      <div className="container d-flex flex-column align-items-center">
        <h3>{this.state.time} sec</h3>
        <Card style={{ width: "18rem" }}>
          <Card.Img
            style={{ height: "230px" }}
            variant="top"
            src={this.state.person.imgSrc}
          />
          <Card.Body>
            <Card.Title style={{ fontWeight: "bold" }}>
              {this.state.person.fullName}
            </Card.Title>
            <Card.Text style={{ fontWeight: "bold" }}>
              Age : {this.state.person.yearsOld}
            </Card.Text>
            <Card.Text style={{ fontWeight: "bold" }}>
              Profession : {this.state.person.profession}
            </Card.Text>
            <Card.Text style={{ fontWeight: "bold" }}>
              experience : {Number(this.props.exp1) + Number(this.props.exp2)}
            </Card.Text>
            <Card.Text style={{ fontWeight: "bold" }}>
              birthYear : { thisYear - this.props.birthYear}
            </Card.Text>
            <Card.Text>bio : {this.state.person.bio}</Card.Text>
          </Card.Body>
        </Card>
      </div>
    );
  }
}