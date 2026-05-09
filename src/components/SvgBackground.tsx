"use client";

import { motion } from "motion/react";
import Card from "./Card";

export default function SvgBackground() {
  const randomDelay = () => `-${Math.random() * 6}s`;
  const randomDuration = () => `${4 + Math.random() * 4}s`;
  return (
    <div className=" flex items-center justify-center min-h-screen">
      <div className=" w-1/2 h-screen py-20 top-0 left-0 absolute -z-1 ">
        <svg
          className="h-auto absolute top-20  "
          viewBox="0 0 718 163"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="left-1"
              x1="0"
              y1="0"
              x2="100"
              y2="0"
              gradientTransform="rotate(20)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FF5558" stopOpacity={0} />
              <stop offset="5%" stopColor="#FF5558" />
              <stop offset="20%" stopColor="#FF55A7" />
              <stop offset="40%" stopColor="#F455FF" />
              <stop offset="50%" stopColor="#B055FF" />
              <stop offset="100%" stopColor="#55F4FF" stopOpacity={0} />

              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="700 0"
                to="-1000 0"
                dur="5s"
                begin="-5s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>
          <path
            d="M0 0.5H324.5C331.127 0.5 336.5 5.87258 336.5 12.5V150.5C336.5 157.127 341.873 162.5 348.5 162.5H717.5"
            stroke="#FAFAFA"
            strokeWidth={3}
          />
          <motion.path
            // pathLength={1}
            // strokeDasharray="0.05 1"
            // strokeDashoffset="1"
            // initial={{
            //   strokeDashoffset: 0,
            // }}
            // animate={{
            //   strokeDashoffset: 1,
            // }}
            // transition={{
            //   duration: 2,
            //   repeat: Infinity,
            //   ease: "linear",
            // }}
            strokeWidth={3}
            d="M0 0.5H324.5C331.127 0.5 336.5 5.87258 336.5 12.5V150.5C336.5 157.127 341.873 162.5 348.5 162.5H717.5"
            stroke="url(#left-1)"
          />
        </svg>
        <svg
          className="h-auto  absolute top-1/2  -translate-y-1/2"
          viewBox="0 0 717 4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="left-2"
              x1="0"
              y1="0"
              x2="100"
              y2="0"
              gradientTransform="rotate(20)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FF5558" stopOpacity={0} />
              <stop offset="5%" stopColor="#FF5558" />
              <stop offset="20%" stopColor="#FF55A7" />
              <stop offset="40%" stopColor="#F455FF" />
              <stop offset="50%" stopColor="#B055FF" />
              <stop offset="100%" stopColor="#55F4FF" stopOpacity={0} />

              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="700 0"
                to="-1000 0"
                dur="7s"
                begin="-2s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>
          <path d="M0 0.5H716.5" strokeWidth={3} stroke="#FAFAFA" />
          <path d="M0 0.5H716.5" strokeWidth={3} stroke="url(#left-2)" />
        </svg>
        <svg
          className="h-auto  absolute bottom-20 "
          viewBox="0 0 718 163"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="left-3"
              x1="0"
              y1="0"
              x2="100"
              y2="0"
              gradientTransform="rotate(20)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FF5558" stopOpacity={0} />
              <stop offset="5%" stopColor="#FF5558" />
              <stop offset="20%" stopColor="#FF55A7" />
              <stop offset="40%" stopColor="#F455FF" />
              <stop offset="50%" stopColor="#B055FF" />
              <stop offset="100%" stopColor="#55F4FF" stopOpacity={0} />

              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="700 0"
                to="-1000 0"
                dur="4s"
                begin="-6s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>

          <path
            d="M0 162.5H324.5C331.127 162.5 336.5 157.127 336.5 150.5V12.5C336.5 5.87259 341.873 0.5 348.5 0.5H717.5"
            strokeWidth={3}
            stroke="#FAFAFA"
          />
          <path
            d="M0 162.5H324.5C331.127 162.5 336.5 157.127 336.5 150.5V12.5C336.5 5.87259 341.873 0.5 348.5 0.5H717.5"
            strokeWidth={3}
            stroke="url(#left-3)"
          />
        </svg>
      </div>
      <div className=" w-1/2  h-screen py-20 absolute right-0 top-0 -z-1 ">
        <svg
          className="h-auto absolute top-20 "
          viewBox="0 0 718 163"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <motion.linearGradient
              id="right-1"
              x1="0"
              y1="0"
              x2="100"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#55F4FF" stopOpacity={0} />
              <stop offset="30%" stopColor="#55F4FF" stopOpacity={0.3} />
              <stop offset="40%" stopColor="#B055FF" />
              <stop offset="50%" stopColor="#F455FF" />
              <stop offset="60%" stopColor="#FF55A7" />
              <stop offset="100%" stopColor="#FF5558" stopOpacity={0} />

              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="100 0"
                to="1000 0"
                dur="4s"
                begin="-5s"
                repeatCount="indefinite"
              />
            </motion.linearGradient>
          </defs>

          <path
            d="M717.5 0.5H393C386.373 0.5 381 5.87258 381 12.5V150.5C381 157.127 375.627 162.5 369 162.5H0"
            stroke="#FAFAFA"
            strokeWidth={3}
          />
          <path
            d="M717.5 0.5H393C386.373 0.5 381 5.87258 381 12.5V150.5C381 157.127 375.627 162.5 369 162.5H0"
            stroke="url(#right-1)"
            strokeWidth={3}
          />
        </svg>
        <svg
          className="h-auto  absolute top-1/2  -translate-y-1/2"
          viewBox="0 0 721 4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="right-2"
              x1="0"
              y1="0"
              x2="100"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#55F4FF" stopOpacity={0} />
              <stop offset="30%" stopColor="#55F4FF" stopOpacity={0.3} />
              <stop offset="40%" stopColor="#B055FF" />
              <stop offset="50%" stopColor="#F455FF" />
              <stop offset="60%" stopColor="#FF55A7" />
              <stop offset="100%" stopColor="#FF5558" stopOpacity={0} />

              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="100 0"
                to="1000 0"
                dur="6s"
                begin="-7s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>

          <path d="M0 0.5H721" strokeWidth={3} stroke="#FAFAFA" />
          <path d="M0 0.5H721" strokeWidth={3} stroke="url(#right-2)" />
        </svg>
        <svg
          className="h-auto  absolute bottom-20 "
          viewBox="0 0 718 163"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="right-3"
              x1="0"
              y1="0"
              x2="100"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#55F4FF" stopOpacity={0} />
              <stop offset="30%" stopColor="#55F4FF" stopOpacity={0.3} />
              <stop offset="40%" stopColor="#B055FF" />
              <stop offset="50%" stopColor="#F455FF" />
              <stop offset="60%" stopColor="#FF55A7" />
              <stop offset="100%" stopColor="#FF5558" stopOpacity={0} />

              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="100 0"
                to="1000 0"
                dur="5s"
                begin="-3s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>

          <path
            d="M717.5 162.5H393C386.373 162.5 381 157.127 381 150.5V12.5C381 5.87259 375.627 0.5 369 0.5H0"
            stroke="#FAFAFA"
            strokeWidth={3}
          />
          <path
            d="M717.5 162.5H393C386.373 162.5 381 157.127 381 150.5V12.5C381 5.87259 375.627 0.5 369 0.5H0"
            stroke="url(#right-3) "
            strokeWidth={3}
          />
        </svg>
      </div>

      <Card />
    </div>
  );
}
