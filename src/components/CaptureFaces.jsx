import React, { useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router-dom";

export default function CaptureFaces() {
  const imageCount = 200;

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [streaming, setStreaming] = useState(false);
  const [captureCount, setCaptureCount] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  const intervalRef = useRef(null);

  const data = useLoaderData()
  console.log(data);
  

  // Example values
  const userId = data.userId;
  const classroom = data.classRoomName;
  const rollNumber = data.rollNumber;
  const department = data.departmentName;
  const username = data.name;
  // Face direction instructions
  const messages = [
    "Look Straight",
    "Turn Left",
    "Turn Right",
    "Look Up",
    "Look Down",
    "Smile Slightly",
    "Move Slightly Back",
    "Move Slightly Forward",
  ];

  useEffect(() => {
    startCamera();

    return () => {
      // Cleanup camera
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      const stream = videoRef.current?.srcObject;

      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      videoRef.current.srcObject = stream;
    } catch (err) {
      console.error(err);
      alert("Camera access denied or unavailable");
    }
  };

  const startCapture = () => {
    if (streaming) return;

    setStreaming(true);

    let count = 0;

    intervalRef.current = setInterval(() => {
      captureFrame();

      count++;

      setCaptureCount(count);

      // Change instruction every 5 captures
      if (count % 5 === 0) {
        setMessageIndex((prev) => (prev + 1) % messages.length);
      }

      // Stop after 40 images
      if (count >= imageCount) {
        clearInterval(intervalRef.current);

        setStreaming(false);
      }
    }, 500);
  };

  const captureFrame = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    const ctx = canvas.getContext("2d");

    // Reduced resolution for faster upload
    canvas.width = 320;
    canvas.height = 240;

    ctx.drawImage(video, 0, 0, 320, 240);

    canvas.toBlob(
      async (blob) => {
        const formData = new FormData();

        formData.append("image", blob);
        formData.append("userId", userId);
        formData.append("classroom", classroom);
        formData.append("rollNumber", rollNumber);
        formData.append("department",department);
        formData.append("username",username);

        try {
          // Replace localhost with your laptop IP/ngrok URL for mobile
          await fetch("http://192.168.1.3:5000/upload", {
            method: "POST",
            body: formData,
          });

          console.log("Frame uploaded");
        } catch (err) {
          console.error(err);
        }
      },
      "image/jpeg",
      0.6,
    ); // compressed JPEG quality
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card w-full max-w-2xl bg-base-100 shadow-2xl">
        <div className="card-body items-center text-center">
          <h1 className="text-3xl font-bold mb-2">Student Face Capture for {username}</h1>

          <p className="text-lg font-semibold text-primary mb-4">
            {messages[messageIndex]}
          </p>

          <div className="relative rounded-2xl overflow-hidden border border-base-300 shadow-lg">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full max-h-[500px] object-cover"
            />
          </div>

          <canvas ref={canvasRef} className="hidden" />
         <div>class: {classroom} roll: {rollNumber} department: {department}</div>
          <div className="stats shadow mt-6">
            <div className="stat">
              <div className="stat-title">Images Captured</div>

              <div className="stat-value text-primary">{captureCount}</div>
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <button
              className={`btn btn-primary ${streaming ? "btn-disabled" : ""}`}
              onClick={startCapture}
            >
              {streaming ? "Capturing..." : "Start Capture"}
            </button>
          </div>

          <div className="mt-4 text-sm opacity-70">
            Capture automatically stops after {imageCount} images.
            <div className="text-warning">
                {captureCount >= imageCount
              ? "Done capturing, you can close the window"
              : "Don't close the window while capturing images"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
