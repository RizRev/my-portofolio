import Image from "next/image"
import "./style.css";

export default async function Page() {
    return (
        <div>
            <div className="home-header-outer">
                <div className="home-header-inner">
                </div>
            </div>
            <div className="home-banner">
                <div className="home-banner-inner">
                    <p className="home-banner-title">Revanda .</p>
                    <div className="home-banner-badge">
                        <p className="home-banner-badge-text">Hallo</p>
                    </div>
                </div>
            </div>
            {/* Row 2 */}
            <div className="home-row2">
                <div className="home-about-container">
                    <p className="home-about-title">About me</p>
                    <p className="home-about-desc">I&apos;m from Indonesia and working as Developer. Build some Web and Apps to make your life so Easy</p>
                    <p className="home-about-desc">likes to explore the latest Technology to achieve Perfect and Efficient results</p>
                </div>
                <div className="home-about-img-container">
                    <Image
                    className="home-about-img"
                    src="/me2.png"
                    alt="me"
                    width={410}
                    height={410}
                    priority
                    />
                </div>
                <div style={{
                    padding: "35px",
                    borderInlineWidth: 1,
                    borderColor:"#2A323E",
                    width: 455
                }}>
                    <p 
                    style={{
                        fontSize: "20px",
                        fontWeight: "bold",
                        color: "orangered",
                        marginBottom: 15
                    }}
                    >EXPERIMENT</p>
                    <div>
                        <div
                        style={{
                            borderRadius: 20,
                            borderWidth: 1,
                            borderColor:"#2A323E",
                            height: 105,
                            marginBottom: 22,
                        }}
                        >
                            <p
                            style={{
                                fontSize: 29,
                                fontWeight: "800",
                                marginTop: 13,
                                marginLeft: 23
                            }}
                            >Recipe</p>
                            <p
                            style={{
                                color: "#77818F",
                                marginLeft: 23
                            }}
                            >Sharing Delicious Food</p>
                        </div>
                        <div
                        style={{
                            borderRadius: 20,
                            borderWidth: 1,
                            borderColor:"#2A323E",
                            height: 105,
                            marginBottom: 22
                        }}
                        >
                            <p
                            style={{
                                fontSize: 29,
                                fontWeight: "800",
                                marginTop: 13,
                                marginLeft: 23
                            }}
                            >Ticket</p>
                            <p
                            style={{
                                color: "#77818F",
                                marginLeft: 23
                            }}
                            >Traveling all the time</p>
                        </div>
                        <div
                        style={{
                            borderRadius: 20,
                            borderWidth: 1,
                            borderColor:"#2A323E",
                            height: 105,
                            marginBottom: 22
                        }}
                        >
                            <p style={{
                                fontSize: 29,
                                fontWeight: "800",
                                marginTop: 13,
                                marginLeft: 23
                            }}
                            >Book Galery</p>
                            <p style={{
                                color: "#77818F",
                                marginLeft: 23
                            }}>Window of world</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Row 3 */}
            <div style={{
                height: 350,
                width: 1365,
                marginInline: "auto",
                borderInlineWidth: 1,
                borderBottomWidth: 1,
                borderColor:"#2A323E",
            }}>
                <div style={{
                    height: 120,
                    fontWeight: 500,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",   
                    alignSelf: "center"
                }}>
                    <p style={{
                        fontSize: 24,
                    }}>Companies I&apos;ve worked with</p>
                </div>
                <div style={{
                    display: "flex",
                    flexDirection: 'row',
                    justifyContent: "space-evenly"
                }}>
                    <div style={{
                        width: 400,
                        display: "flex",
                        flexDirection: 'column',
                        justifyContent: "center",
                        alignItems: "center",
                    }}>
                        <Image
                        style={{
                        }}
                        alt="pegadaian-logo"
                        src="/pagadaian-monochrome.png"
                        height={100}
                        width={300}
                        priority
                        />

                        <p style={{
                            textAlign: "center",
                            color: "#77818F",
                        }}>PT Pegadaian, Indonesia&apos;s largest pawnshop, plays a crucial role in community empowerment by providing accessible financial services and loans.</p>
                    </div>
                    <div style={{
                        width: 400,
                        display: "flex",
                        flexDirection: 'column',
                        justifyContent: "center",
                        alignItems: "center",
                    }}>
                        <Image
                        style={{
                        }}
                        alt="pegadaian-logo"
                        src="/prodigium-monochrome.png"
                        height={100}
                        width={200}
                        priority
                        />
                        <p style={{
                            textAlign: 'center',
                            color: "#77818F",
                        }}>
                        Prodigium, a Jakarta startup, excels in room cleaning services, making a significant impact on cleanliness for a wide consumer base.</p>
                    </div>
                </div>
            </div>
            {/* Row 4 */}
            <div style={{
                height: 450,
                width: 1365,
                marginInline: "auto",
                borderInlineWidth: 1,
                borderBottomWidth: 1,
                borderColor:"#2A323E",
                display: "flex",
                flexDirection: "column",                
            }}>
                <div style={{
                    height: 120,
                    fontWeight: 500,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",   
                    alignSelf: "center",
                }}>
                    <p style={{
                        fontSize: 24,
                        opacity: 0.8
                    }}>My Stack Development</p>                    
                </div>
                    <div style={{
                        height: 280,
                        display: "flex", 
                        flexDirection: "row",
                        width: "100%",
                        justifyContent: "space-evenly",
                        alignItems: "flex-end",
                    }}>
                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        }}>
                            <div style={{
                                width: 130,
                                display: "flex",
                                flexDirection: "row",
                                flexWrap: "wrap",
                                justifyContent: "space-between",
                                rowGap: 15
                            }}>
                                <Image
                                src="/Next - Mono.png"
                                alt="Next"
                                width={54}
                                height={54}
                                priority
                                />
                                <Image
                                src="/React - Mono.png"
                                alt="React"
                                width={54}
                                height={54}
                                priority
                                />
                                <Image
                                src="/Vue - Mono.png"
                                alt="Vue"
                                width={54}
                                height={54}
                                priority
                                />
                            </div>
                            <p style={{
                                marginTop: 25
                            }}>Front-End Framework</p>
                        </div>
                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        }}>
                            <div style={{
                                width: 130,
                                display: "flex",
                                flexDirection: "row",
                                flexWrap: "wrap",
                                justifyContent: "center"
                            }}>
                                <Image
                                src="/Pg - Mono.png"
                                alt="Pg"
                                width={54}
                                height={54}
                                priority
                                />
                            </div>
                            <p style={{
                                marginTop: 25
                            }}>Database</p>
                        </div>
                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        }}>
                            <div style={{
                                width: 130,
                                display: "flex",
                                flexDirection: "row",
                                flexWrap: "wrap",
                                justifyContent: "space-between",
                                rowGap: 15
                            }}>
                                <Image
                                src="/Node - Mono.png"
                                alt="Node"
                                width={54}
                                height={54}
                                priority
                                />
                                <Image
                                src="/CSS - Mono.png"
                                alt="CSS"
                                width={54}
                                height={54}
                                priority
                                />
                                <Image
                                src="/HTML - Mono.png"
                                alt="HTML"
                                width={54}
                                height={54}
                                priority
                                />
                                <Image
                                src="/JS - Mono.png"
                                alt="JS"
                                width={54}
                                height={54}
                                priority
                                />
                                <Image
                                src="/Ts - Mono.png"
                                alt="Ts"
                                width={54}
                                height={54}
                                priority
                                />
                            </div>
                            <p style={{
                                marginTop: 25
                            }}>Basic</p>
                        </div>
                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        }}>
                            <div style={{
                                width: 130,
                                display: "flex",
                                flexDirection: "row",
                                flexWrap: "wrap",
                                justifyContent: "center"
                            }}>
                                <Image
                                style={{
                                    backgroundColor: "#1a1a1a",
                                    borderRadius: 15
                                }}
                                src="/Express - Mono.png"
                                alt="Express"
                                width={54}
                                height={54}
                                priority
                                />
                            </div>
                            <p style={{
                                marginTop: 25
                            }}>Backend</p>
                        </div>
                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        }}>
                            <div style={{
                                width: 130,
                                display: "flex",
                                flexDirection: "row",
                                flexWrap: "wrap",
                                justifyContent: "center"
                            }}>
                                <Image
                                src="/Docker - Mono.png"
                                alt="Docker"
                                width={54}
                                height={54}
                                priority
                                />
                            </div>
                            <p style={{
                                marginTop: 25
                            }}>Development and Optimization</p>
                        </div>
                    </div>
            </div>
            {/* Row 4 */}
            <div style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",   
                alignSelf: "center",
                height: 220,
                width: 1365,
                marginInline: "auto",
                marginBottom: 70,
                borderInlineWidth: 1,
                borderBottomWidth: 1,
                borderColor:"#2A323E",
            }}>
                <p>I&apos;m looking for freelance, enjoy to share your project with me</p>
                <p>Call me</p>
                <p>2024 </p>
            </div>
        </div>
    )
}
