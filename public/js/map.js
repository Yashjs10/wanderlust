 function initMap() {
    var map = new google.maps.Map(document.getElementById("map"), {
      zoom: 12,
      center: { lat: 28.6139, lng: 77.2090 } // Default center
    });

    var geocoder = new google.maps.Geocoder();

    // Example: Convert address into lat/lng
    geocodeAddress(geocoder, map, "India Gate, New Delhi");
  }

  function geocodeAddress(geocoder, map, address) {
    geocoder.geocode({ address: address }, function (results, status) {
      if (status === "OK") {
        map.setCenter(results[0].geometry.location);
        new google.maps.Marker({
          map: map,
          position: results[0].geometry.location,
          title: address
        });
        console.log("Geocoded location:", results[0].geometry.location.toString());
      } else {
        alert("Geocode was not successful: " + status);
      }
    });
  }