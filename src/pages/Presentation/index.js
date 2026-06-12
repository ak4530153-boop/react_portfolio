/*
=========================================================
* Adityaa Kumar React - v2.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-kit-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";

// Adityaa Kumar React components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import MKSocialButton from "components/MKSocialButton";

// Adityaa Kumar React examples
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import DefaultFooter from "examples/Footers/DefaultFooter";
//import FilledInfoCard from "examples/Cards/InfoCards/FilledInfoCard";

// Presentation page sections
//import Counters from "pages/Presentation/sections/Counters";
//import Information from "pages/Presentation/sections/Information";
//import DesignBlocks from "pages/Presentation/sections/DesignBlocks";
//import Pages from "pages/Presentation/sections/Pages";
import Testimonials from "pages/Presentation/sections/Testimonials";
import Download from "pages/Presentation/sections/Download";

// Presentation page components
//import BuiltByDevelopers from "pages/Presentation/components/BuiltByDevelopers";

// Routes
import routes from "routes";
import footerRoutes from "footer.routes";

// Images


function Presentation() {
  const bgVideo = "/videos/bg.mp4";
  return (
    <>
      <DefaultNavbar
        routes={routes}
        action={{
          type: "external",
          route: "https://www.creative-tim.com/product/material-kit-react",
          label: "free download",
          color: "info",
        }}
        sticky
      />
<MKBox
  minHeight="75vh"
  width="100%"
  sx={{
    position: "relative",
    overflow: "hidden",
    display: "grid",
    placeItems: "center",
  }}
>
  <video
  autoPlay
  muted
  loop
  playsInline
  style={{
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: -2,
  }}
>
  <source src={bgVideo} type="video/mp4" />
</video>

<div
  style={{
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    zIndex: -1,
  }}
/>
        <Container>
         <Grid
  container
  item
  xs={12}
  lg={8}
  justifyContent="center"
  mx="auto"
  textAlign="center"
>
            <MKTypography
              variant="h1"
              color="white"
              mt={-6}
              mb={1}
              sx={{
                fontSize: { xs: "3rem", md: "5rem" },
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 800,
                textShadow: "0 4px 20px rgba(0,0,0,0.5)",
                letterSpacing: "2px",
              }}
            >
              Aditya Kumar
            </MKTypography>
           <MKTypography
  variant="h4"
  color="white"
  textAlign="center"
  px={{ xs: 2, lg: 8 }}
  mt={2}
  sx={{
    fontWeight: 400,
    textShadow: "0 2px 10px rgba(0,0,0,0.5)",
  }}
>
  B.Tech IT Student • React Developer • AI Enthusiast
  <br />
  Building modern web applications and exploring AI technologies.
</MKTypography>
          </Grid>
        </Container>
      </MKBox>
      <Card
        sx={{
          p: 2,
          mx: { xs: 2, lg: 3 },
          mt: -8,
          mb: 4,
          backgroundColor: ({ palette: { white }, functions: { rgba } }) => rgba(white.main, 0.8),
          backdropFilter: "saturate(200%) blur(30px)",
          boxShadow: ({ boxShadows: { xxl } }) => xxl,
        }}
      >
{/* <Counters /> */}
{/* <Information /> */}
{/* <DesignBlocks /> */}
{/* <Pages /> */}

<Container sx={{ py: 8 }}>
  <MKTypography
    variant="h2"
    textAlign="center"
    fontWeight="bold"
    mb={4}
  >
    About Me
  </MKTypography>

  <MKTypography
    variant="body1"
    textAlign="center"
    color="text"
    px={{ xs: 2, md: 10 }}
  >
    I'm Kishan Mishra, a B.Tech Information Technology student at IMS Engineering
    College. I enjoy building modern web applications using React, learning
    Artificial Intelligence, and solving real-world problems through technology.
  </MKTypography>
</Container>



<Container sx={{ py: 6 }}>
  <MKTypography
    variant="h2"
    textAlign="center"
    fontWeight="bold"
    mb={5}
  >
    Skills
  </MKTypography>

  <Grid container spacing={3}>
    {[
      "Java",
      "Python",
      "React",
      "JavaScript",
      "HTML/CSS",
      "SQL",
      "Git & GitHub",
      "AI / ML",
    ].map((skill) => (
      <Grid item xs={6} md={3} key={skill}>
        <Card
          sx={{
            p: 3,
            textAlign: "center",
            transition: "0.3s",
            cursor: "pointer",
            "&:hover": {
              transform: "translateY(-8px)",
            },
          }}
        >
          <MKTypography variant="h6">
            {skill}
          </MKTypography>
        </Card>
      </Grid>
    ))}
  </Grid>
</Container>


        <Testimonials />
        <Download />
        <MKBox pt={18} pb={6}>
          <Container>
            <Grid container spacing={3}>
              <Grid item xs={12} lg={5} ml="auto" sx={{ textAlign: { xs: "center", lg: "left" } }}>
                <MKTypography variant="h4" fontWeight="bold" mb={0.5}>
                  Thank you for your support!
                </MKTypography>
                <MKTypography variant="body1" color="text">
                  We deliver the best web products
                </MKTypography>
              </Grid>
              <Grid
                item
                xs={12}
                lg={5}
                my={{ xs: 5, lg: "auto" }}
                mr={{ xs: 0, lg: "auto" }}
                sx={{ textAlign: { xs: "center", lg: "right" } }}
              >
                <MKSocialButton
                  component="a"
                  href="https://twitter.com/intent/tweet?text=Check%20Material%20Design%20System%20made%20by%20%40CreativeTim%20%23webdesign%20%23designsystem%20%23mui5&amp;url=https%3A%2F%2Fwww.creative-tim.com%2Fproduct%2Fmaterial-kit-react"
                  target="_blank"
                  color="twitter"
                  sx={{ mr: 1 }}
                >
                  <i className="fab fa-twitter" />
                  &nbsp;Tweet
                </MKSocialButton>
                <MKSocialButton
                  component="a"
                  href="https://www.facebook.com/sharer/sharer.php?u=https://www.creative-tim.com/product/material-kit-react"
                  target="_blank"
                  color="facebook"
                  sx={{ mr: 1 }}
                >
                  <i className="fab fa-facebook" />
                  &nbsp;Share
                </MKSocialButton>
                <MKSocialButton
                  component="a"
                  href="https://www.pinterest.com/pin/create/button/?url=https://www.creative-tim.com/product/material-kit-react"
                  target="_blank"
                  color="pinterest"
                >
                  <i className="fab fa-pinterest" />
                  &nbsp;Pin it
                </MKSocialButton>
              </Grid>
            </Grid>
          </Container>
        </MKBox>
      </Card>
      <MKBox pt={6} px={1} mt={6}>
        <DefaultFooter content={footerRoutes} />
      </MKBox>
    </>
  );
}

export default Presentation;
