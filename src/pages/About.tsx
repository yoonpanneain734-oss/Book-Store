import { useNavigate } from "react-router-dom";
import { BookOpen, Heart, Star } from "lucide-react";
import "./About.css";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <p className="about-label">GET TO KNOW US</p>
        <h1>About Our Book Store</h1>
        <p>
          A little place for big stories, new ideas, and endless imagination.
        </p>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800"
            alt="Beautiful bookstore"
          />
        </div>

        <div className="about-story-content">
          <p className="about-subtitle">OUR STORY</p>
          <h2>Welcome to Book Store</h2>
          <p>
            Book Store is an online bookstore created for people who love
            reading and discovering new stories.
          </p>
          <p>
            We believe that every book has something special to offer. Whether
            you enjoy fiction, adventure, romance, or educational books, our
            collection helps you discover something new to read.
          </p>
          <p>
            Our goal is to make finding and exploring books simple, enjoyable,
            and convenient for everyone.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-values">
        <div className="value-card">
          <BookOpen size={35} />
          <h3>Our Mission</h3>
          <p>
            To make books accessible and help readers discover stories and
            knowledge they love.
          </p>
        </div>

        <div className="value-card">
          <Heart size={35} />
          <h3>Our Vision</h3>
          <p>
            To create a welcoming online space where everyone can enjoy the
            wonderful world of reading.
          </p>
        </div>

        <div className="value-card">
          <Star size={35} />
          <h3>Our Values</h3>
          <p>
            We value knowledge, creativity, imagination, and the joy of reading.
          </p>
        </div>
      </section>

      {/* Explore Section */}
      <section className="about-bottom">
        <h2>Discover Your Next Great Read</h2>
        <p>Explore our collection and find a book that inspires you.</p>
        <button onClick={() => navigate("/books")}>Explore Books</button>
      </section>
    </div>
  );
};

export default About;
