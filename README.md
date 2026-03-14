Land Use Land Cover (LULC) Map of Netrokona District, Bangladesh

This repository contains a Land Use Land Cover (LULC) map of Netrokona District, Bangladesh, derived from the Google Dynamic World V1 dataset. The LULC classification was performed using Google Earth Engine (GEE) for data extraction and ArcMap for reclassification and analysis.

Dataset Source
Primary Dataset: GOOGLE/DYNAMICWORLD/V1
Study Area: Netrokona District, Bangladesh
Spatial Resolution: 10 meters
Temporal Coverage: Near real-time (2015-present)

Methodology
1. Data Acquisition (Google Earth Engine)
The Dynamic World V1 dataset provides near real-time land use land cover classification with probability layers for each land cover type. The following 9 probability bands were extracted for Netrokona District:

Band Name		          Description								                                          Min	    Max	    Unit
water			            Estimated probability of complete coverage by water		              	0      	1	      meters
trees			            Estimated probability of complete coverage by trees		               	0      	1	      meters
grass		            	Estimated probability of complete coverage by grass		              	0	      1	      meters
flooded_vegetation	  Estimated probability of complete coverage by flooded vegetation    	0	      1	      meters
crops			            Estimated probability of complete coverage by crops		            	  0	      1	      meters
shrub_and_scrub	    	Estimated probability of complete coverage by shrub and scrub		      0	      1	      meters
built		            	Estimated probability of complete coverage by built		              	0	      1	      meters
bare			            Estimated probability of complete coverage by bare		              	0	      1	      meters
snow_and_ice	      	Estimated probability of complete coverage by snow and ice	        	0     	1      	meters

2. Reclassification (ArcMap)
The original 9 probability bands were reclassified into 5 major land cover classes based on the following grouping scheme:

Original Classes		            	Reclassified Group		Class Code
water, snow_and_ice			          Water				                1
trees, grass, flooded_vegetation	Vegetation		            	2
crops, shrub_and_scrub			      Agriculture Land	        	3
bare					                    Bare Land		              	4
built				                    	Built-up Area		          	5	

3. Reclassification Process in ArcMap
The following steps were performed in ArcMap to create the final LULC map:
Import the downloaded GeoTIFF file containing all 9 probability bands
Identify the dominant class for each pixel by comparing probability values
Apply reclassification rules to group similar land cover types
Assign class codes (1-5) to create a thematic raster
Calculate area statistics for each land cover class
Generate final map layout with legend, scale bar, and north arrow

Final Land Cover Classes
Class Name					Description																												Original Classes Included
Water								Water bodies including rivers, lakes, ponds, and wetlands					water, snow_and_ice
Vegetation					Natural vegetation including forests and grasslands								trees, grass, flooded_vegetation
Agriculture Land		Agricultural areas including croplands and shrublands							crops, shrub_and_scrub
Bare Land						Exposed soil, fallow land, and barren areas												bare
Built-up Area				Urban and rural settlements, infrastructure												built

Applications
This LULC map can be used for:
Urban planning and development monitoring
Agricultural land assessment
Environmental change detection
Water resource management
Biodiversity conservation planning
Land use policy development

Limitations
Temporal resolution: Represents a snapshot in time (specific acquisition date)
Spatial resolution: 10m pixel size may not capture very small features
Classification accuracy: Subject to the accuracy of the Dynamic World V1 model
Seasonal variations: May affect classification of agriculture and vegetation

Citation
If you use this data in your research, please cite:
Dynamic World V1: [Citation information from Google Earth Engine]
Original dataset: GOOGLE/DYNAMICWORLD/V1

Contact
Nasimul Sifat
nasimulsifat50@gmail.com
https://github.com/Nasimul-Sifat
