import { LightningElement } from 'lwc';

export default class GoogleMapTest extends LightningElement {
    // Initialize an empty array to hold markers
    addressMarkers = [];
    mapCenter = {};

    connectedCallback() {
        // Define the marker object
        const marker = {
            location: {
              City: "Beerwah",
              Country: "Australia",
              PostalCode: "4519",
              State : "QLD",
              Street : "1638 Steve Irwin Way"
            },
            title: 'Test Location',
            description: 'Direct lat/lng test',
            icon: 'utility:location'
        };

        // Add the marker to the addressMarkers array
        this.addressMarkers = [marker];
        console.log('test'+JSON.stringify(marker));

        // Set the map center based on the marker's location
        this.mapCenter = marker.location;
    }
}