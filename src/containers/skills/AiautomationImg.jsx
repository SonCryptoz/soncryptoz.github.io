import React, { Component } from "react";
import aiautomationImage from "../../assets/images/Aiautomation.png";

export default class AiautomationImg extends Component {
    render() {
        return (
            <img
                src={aiautomationImage}
                alt="AI automation workflow"
                loading="lazy"
                style={{ display: "block", width: "100%", borderRadius: "12px" }}
            />
        );
    }
}
