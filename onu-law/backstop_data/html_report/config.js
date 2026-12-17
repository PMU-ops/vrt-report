report({
  "testSuite": "BackstopJS",
  "tests": [
    {
      "pair": {
        "reference": "../bitmaps_reference/backstop_default_Home_0_document_0_desktop.png",
        "test": "../bitmaps_test/20261217-163656/backstop_default_Home_0_document_0_desktop.png",
        "selector": "document",
        "fileName": "backstop_default_Home_0_document_0_desktop.png",
        "label": "Home",
        "requireSameDimensions": true,
        "misMatchThreshold": 0.1,
        "url": "https://law.onu.edu/",
        "referenceUrl": "https://mu-121526-onu-law-drupal-9.pantheonsite.io/",
        "expect": 0,
        "viewportLabel": "desktop",
        "diff": {
          "isSameDimensions": false,
          "dimensionDifference": {
            "width": 0,
            "height": -1130
          },
          "rawMisMatchPercentage": 41.22509899887689,
          "misMatchPercentage": "41.23",
          "analysisTime": 192
        },
        "diffImage": "../bitmaps_test/20261217-163656/failed_diff_backstop_default_Home_0_document_0_desktop.png"
      },
      "status": "fail"
    },
    {
      "pair": {
        "reference": "../bitmaps_reference/backstop_default_Visit_0_document_0_desktop.png",
        "test": "../bitmaps_test/20261217-163656/backstop_default_Visit_0_document_0_desktop.png",
        "selector": "document",
        "fileName": "backstop_default_Visit_0_document_0_desktop.png",
        "label": "Visit",
        "requireSameDimensions": true,
        "misMatchThreshold": 0.1,
        "url": "https://law.onu.edu/visit",
        "referenceUrl": "https://mu-121526-onu-law-drupal-9.pantheonsite.io/visit",
        "expect": 0,
        "viewportLabel": "desktop",
        "diff": {
          "isSameDimensions": false,
          "dimensionDifference": {
            "width": 0,
            "height": -4697
          },
          "rawMisMatchPercentage": 24.019539911308204,
          "misMatchPercentage": "24.02",
          "analysisTime": 228
        },
        "diffImage": "../bitmaps_test/20261217-163656/failed_diff_backstop_default_Visit_0_document_0_desktop.png"
      },
      "status": "fail"
    },
    {
      "pair": {
        "reference": "../bitmaps_reference/backstop_default_Apply_0_document_0_desktop.png",
        "test": "../bitmaps_test/20261217-163656/backstop_default_Apply_0_document_0_desktop.png",
        "selector": "document",
        "fileName": "backstop_default_Apply_0_document_0_desktop.png",
        "label": "Apply",
        "requireSameDimensions": true,
        "misMatchThreshold": 0.1,
        "url": "https://law.onu.edu/admissions-aid/apply",
        "referenceUrl": "https://mu-121526-onu-law-drupal-9.pantheonsite.io/admissions-aid/apply",
        "expect": 0,
        "viewportLabel": "desktop",
        "diff": {
          "isSameDimensions": false,
          "dimensionDifference": {
            "width": 0,
            "height": 693
          },
          "rawMisMatchPercentage": 35.94219697847842,
          "misMatchPercentage": "35.94",
          "analysisTime": 250
        },
        "diffImage": "../bitmaps_test/20261217-163656/failed_diff_backstop_default_Apply_0_document_0_desktop.png"
      },
      "status": "fail"
    }
  ],
  "id": "backstop_default"
});