<script setup lang="ts">
import {
  IconifyIcon,
  PanelBase,
  PanelSection,
} from '@vrn-vora-front/components-base'
</script>

<template>
  <PanelBase title="Help">
    <PanelSection
      title="Moving in 3D"
      :initial="{
        open: true,
        height: 500,
      }"
    >
      <div class="p-2.5 pt-2 pb-4">
        <ul>
          <li>
            <strong>🔄 Rotate</strong>
            <div>
              <span
                class="icon"
                title="Left button"
              >
                <IconifyIcon
                  collection="mdi"
                  name="mouse-left-click-outline"
                />
              </span>
              Drag
            </div>
          </li>
          <li>
            <strong
              >🔄 Rotate around
              <span class="text-cyan-700">z-axis</span> (roll)</strong
            >
            <div>
              <kbd>control</kbd> + <kbd>shift</kbd> +
              <span
                class="icon"
                title="Left button"
              >
                <IconifyIcon
                  collection="mdi"
                  name="mouse-left-click-outline"
                />
              </span>
              Drag
            </div>
          </li>
          <li>
            <strong>🕹️ Pan</strong>
            <div>
              <ul>
                <li>
                  <span
                    class="icon"
                    title="Right button"
                  >
                    <IconifyIcon
                      collection="mdi"
                      name="mouse-right-click-outline"
                    />
                  </span>
                  Drag
                </li>
                <li>
                  <kbd>control</kbd>
                  +
                  <span
                    class="icon"
                    title="Left button"
                  >
                    <IconifyIcon
                      collection="mdi"
                      name="mouse-left-click-outline"
                    />
                  </span>
                </li>
              </ul>
            </div>
          </li>
          <!-- <li>
            <strong>Focus</strong>
            <div>Drag using three fingers</div>
          </li> -->
          <li>
            <strong>🔍 Focus and zoom</strong>
            <div>
              <span
                class="icon"
                title="Wheel/Middle button"
              >
                <IconifyIcon
                  collection="iconoir"
                  name="mouse-scroll-wheel"
                />
              </span>
              Drag
            </div>
          </li>
          <li>
            <strong>🔍 Zoom</strong>
            <div>
              <span
                class="icon"
                title="Wheel/Middle button"
              >
                <IconifyIcon
                  collection="iconoir"
                  name="mouse-scroll-wheel"
                />
              </span>
              Scroll
            </div>
          </li>
          <li>
            <strong>✂️ Clip</strong>
            <div>
              <kbd>shift</kbd>
              +
              <span
                class="icon"
                title="Wheel/Middle button"
              >
                <IconifyIcon
                  collection="iconoir"
                  name="mouse-scroll-wheel"
                />
              </span>
              Scroll
            </div>
          </li>
          <li>
            <strong>⬆️ Move forward</strong>
            <div>
              <!-- <ul> -->
              <!-- <li> -->
              <kbd class="text-[0.8em]!">W</kbd>
              <!-- </li> -->
              <!-- <li>
                  <span
                    class="icon"
                    title="Wheel/Middle button"
                  >
                    <IconifyIcon
                      collection="fluent"
                      name="xbox-controller-16-filled"
                    />
                  </span>

                  Up
                </li> -->
              <!-- </ul> -->
            </div>
          </li>
          <li>
            <strong>⬇️ Move back</strong>
            <div>
              <!-- <ul> -->
              <!-- <li> -->
              <kbd class="text-[0.8em]!">S</kbd>
              <!-- </li> -->
              <!-- <li>
                  <span
                    class="icon"
                    title="Wheel/Middle button"
                  >
                    <IconifyIcon
                      collection="fluent"
                      name="xbox-controller-16-filled"
                    />
                  </span>

                  Down
                </li> -->
              <!-- </ul> -->
            </div>
          </li>
          <li>
            <strong>⬅️ Move left</strong>
            <div><kbd class="text-[0.8em]!">A</kbd></div>
          </li>
          <li>
            <strong>➡️ Move right</strong>
            <div><kbd class="text-[0.8em]!">D</kbd></div>
          </li>
          <li>
            <strong>🔼 Move up</strong>
            <div><kbd class="text-[0.8em]!">R</kbd></div>
          </li>
          <li>
            <strong>🔽 Move down</strong>
            <div><kbd class="text-[0.8em]!">F</kbd></div>
          </li>
          <li>
            <strong>💨 Boost move</strong>

            <div>
              <kbd>shift</kbd> + (<span class="underline">Move</span> Commands)
            </div>
          </li>
          <li>
            <strong>🔄 Roll left</strong>
            <div><kbd class="text-[0.8em]!">Q</kbd></div>
          </li>
          <li>
            <strong>🔃 Roll right</strong>
            <div><kbd class="text-[0.8em]!">E</kbd></div>
          </li>
          <li>
            <strong>⤴️ Pitch up</strong>
            <div><kbd>shift</kbd> + <kbd class="text-[0.8em]!">↑</kbd></div>
          </li>
          <li>
            <strong>⤵️ Pitch down</strong>
            <div><kbd>shift</kbd> + <kbd class="text-[0.8em]!">↓</kbd></div>
          </li>
          <li>
            <strong>↪️ Yaw left</strong>
            <div><kbd>shift</kbd> + <kbd class="text-[0.8em]!">←</kbd></div>
          </li>
          <li>
            <strong>↩️ Yaw right</strong>
            <div><kbd>shift</kbd> + <kbd class="text-[0.8em]!">→</kbd></div>
          </li>

          <li>
            <strong>🔏 Enable pointer lock</strong>
            <div><kbd>space</kbd> + <kbd>control</kbd></div>
          </li>
        </ul>
      </div>
    </PanelSection>
    <PanelSection
      title="Mouse & Key Controls"
      :initial="{
        open: true,
        height: 500,
      }"
    >
      <div class="p-2.5 pt-2 pb-4">
        <ul>
          <li>
            <strong>🔦 Highlight</strong>
            <div>
              <span
                class="icon"
                title="Mouse"
              >
                <IconifyIcon
                  collection="mdi"
                  name="mouse-scroll-wheel"
                />
              </span>
              Hover on target
            </div>
          </li>

          <hr class="my-4" />

          <li>
            <strong>🎦 Focus</strong>
            <div>
              <span
                class="icon"
                title="Wheel/Middle button"
              >
                <IconifyIcon
                  collection="iconoir"
                  name="mouse-scroll-wheel"
                />
              </span>
              Click on target
            </div>
          </li>

          <hr class="my-4" />

          <li>
            <strong>✅ Target-Only Selection</strong>
            <div>
              <span
                class="icon"
                title="Left button"
              >
                <IconifyIcon
                  collection="mdi"
                  name="mouse-left-click-outline"
                />
              </span>
              Click on target
            </div>
          </li>
          <li>
            <strong>🔁 Toggle Selection</strong>
            <div>
              <kbd>control</kbd> +
              <span
                class="icon"
                title="Left button"
              >
                <IconifyIcon
                  collection="mdi"
                  name="mouse-left-click-outline"
                />
              </span>
              Click on target
            </div>
          </li>
          <li>
            <strong>✅🆙 Level-Up Selection</strong>
            <div>
              <span
                class="icon"
                title="Left button"
              >
                <IconifyIcon
                  collection="mdi"
                  name="mouse-left-click-outline"
                />
              </span>
              Double Click on target
            </div>
          </li>
          <li>
            <strong>✅🆙➕ Add Level-Up Selection</strong>
            <div>
              <kbd>control</kbd> +
              <span
                class="icon"
                title="Left button"
              >
                <IconifyIcon
                  collection="mdi"
                  name="mouse-left-click-outline"
                />
              </span>
              Double Click on target
            </div>
          </li>
          <li>
            <strong>🈳 Deselect all</strong>
            <div>
              <span
                class="icon"
                title="Left button"
              >
                <IconifyIcon
                  collection="mdi"
                  name="mouse-left-click-outline"
                />
              </span>
              Click on nothing
            </div>
          </li>

          <!-- <li>
            <strong>Spin Animation</strong>
            <div>Press i</div>
          </li>
          <li>
            <strong>Rock Animation</strong>
            <div>Press t</div>
          </li>
          <li>
            <strong>Toggle Fly Mode</strong>
            <div>Press space + shift key</div>
          </li>
          <li>
            <strong>Reset View</strong>
            <div>Press o</div>
          </li>
          <li>
            <strong>Global Illumination</strong>
            <div>Press g</div>
          </li> -->
        </ul>
      </div>
    </PanelSection>
    <PanelSection
      title="Contacts"
      :initial="{
        open: false,
        height: 200,
      }"
    >
      <div class="p-1.5">
        <p>For any inquiries, please contact</p>

        <ul class="list-disc list-inside mt-4">
          <li>18층 AI연구소 수리응용2팀 김주호</li>
          <li class="mt-0!">
            <a
              href="mailto:kimjuho@voronoi.io?subject=VORA%20Feedback"
              class="text-emerald-700 underline"
            >
              kimjuho@voronoi.io
            </a>
          </li>
        </ul>
      </div>
    </PanelSection>
  </PanelBase>
</template>

<style scoped>
span.icon {
  display: inline;

  & > *:first-child {
    display: inline-block;
    font-size: 1.5em;
  }
}

ul li + li {
  margin-top: 12px;
}

ul > li > strong + div {
  padding-left: 20px;
  padding-right: 5px;
}

ul ul {
  list-style-position: inside;

  ::marker {
    content: '• ';
  }

  li {
    padding-left: 2px;
  }
}

kbd {
  border: 1px solid whitesmoke;
  background-color: whitesmoke;
  border-radius: 4px;
  text-transform: uppercase;
  padding: 1px;
  font-size: x-small;
}

/* copied from fonts.css */
kbd {
  font-family: 'Google Sans Code', monospace;
  font-optical-sizing: auto;
  font-style: normal;
}

kbd.one-char {
  font-size: 0.8em;
}
</style>
