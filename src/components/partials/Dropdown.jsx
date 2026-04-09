import React from "react";

export default function Dropdown() {
  return (
    <div className="h-15 w-15">
      <div class="select-menu">
        <div class="select-btn">
          <span class="sBtn-text">Popular</span>

          <svg role="img" viewBox="0 0 512 512">
            <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" />
          </svg>
        </div>

        <ul class="options">
          <li class="option">
            <span class="option-text">Popular</span>
          </li>

          <li class="option">
            <span class="option-text">Old</span>
          </li>

          <li class="option">
            <span class="option-text">New</span>
          </li>

          <li class="option">
            <span class="option-text">Recent</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
