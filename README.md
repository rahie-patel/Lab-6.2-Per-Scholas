Reflection Questions: 

1) It is important to handle errors for each individual API call rather than just at the end of the promise chain as certain errors such as data or network errors may only occur in those specific API functions, and the default javascript error won't pick show what the error so accounting for those specific things is important to do early.
2) Using custom error classes improve debugging and error identification by identifying potential issues and creating specific errors that the default typescript/javascript won't address or show, so if there is problems fetching data from the API or any network issue, the custom error classes can account for that and tell the person that this is what the issue with fetching the API is.
3) A retry mechanism may be more effective than an immediate failure response if something like math.random is being used and the probability of success is higher than the probability of failure, as sometimes small failure points can be disregarded if they are negligible.

I want to point out that I used AI to help with the assignment, but it was more so a tool to help me understand how to create promises, chain them together and the proper syntax but I did understand what i was doing and why i was doing it and if I were to do another one in the future, I think I could do it on my own with the knowledge from the assignment. 
