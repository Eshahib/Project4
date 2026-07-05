# Web Development Project 4 - Veni Vici

Submitted by: **Emilio Shahib**

This web app: **allows users to discover random cat breeds using The Cat API. Each discovery displays an image and matching breed details. Users can click attributes to ban them from future results and can also view a session history of previously discovered cats.**

Time spent: **6** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Application features a 'Discover' or similarly named button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data**
  - [x] Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data
  - [x] The type of attribute displayed for each image is consistent across API calls
- [x] **Only one item/API call is viewable at a time and at least one image is displayed per API call**
  - [x] A single result of an API call is displayed at a time
  - [x] Displayed attributes match the displayed image
  - [x] There is at least one image per API call
- [x] **API call response results appear random to the user**
  - [x] The app uses a random API endpoint with a large amount of cat data
- [x] **Clicking on a displayed value for one attribute adds it to a displayed ban list**
  - [x] At least one attribute for each API result is clickable
  - [x] Clicking on a clickable attribute not on the ban list immediately adds it to the ban list
  - [x] Clicking on an attribute in the ban list immediately removes it from the ban list
- [x] **Attributes on the ban list prevent further images/API results with that attribute from being displayed**

## Stretch Features

The following **stretch** features are implemented:

- [x] Multiple types of attributes are clickable and can be added to the ban list
- [x] Users can see a stored history of their previously viewed items from this session
- [x] A dedicated section of the application displays all the previous images/attributes seen before
- [x] Each time the API call button is clicked, the history updates with the newest API result

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='YOUR_GIF_LINK_HERE' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with **Kap** or **ScreenToGif**

## Notes

The app uses The Cat API endpoint that returns random cat images with breed data. The ban list checks each new API result and skips results that match any banned breed, origin, temperament, or life span.

## License

    Copyright 2026 Emilio Shahib

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
