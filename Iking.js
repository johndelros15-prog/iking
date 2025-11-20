// Product Data with Real Images
const products = {
    shoes: [
        { 
            id: 1, 
            name: "Royal Sneakers", 
            price: 299, 
            image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
            description: "Premium leather sneakers with gold accents",
            alt: "White leather sneakers with gold details"
        },
        { 
            id: 2, 
            name: "Elite Loafers", 
            price: 399, 
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDlRtu6WZW6mMCw89p_A3NbQKuQExsBH-9mw&s",
            description: "Handcrafted Italian leather loafers",
            alt: "Brown leather loafers on wooden surface"
        },
        { 
            id: 3, 
            name: "Sport Lux", 
            price: 249, 
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
            description: "Luxury sports shoes with memory foam",
            alt: "Modern athletic shoes with premium materials"
        },
        { 
            id: 4, 
            name: "Classic Oxfords", 
            price: 449, 
            image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
            description: "Timeless Oxford shoes for formal occasions",
            alt: "Black leather Oxford shoes side by side"
        },
        { 
            id: 5, 
            name: "Urban Boots", 
            price: 349, 
            image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=400&fit=crop",
            description: "Stylish boots for the modern gentleman",
            alt: "Tan leather boots with rugged sole"
        }
    ],
    jackets: [
        { 
            id: 6, 
            name: "Royal Blazer", 
            price: 599, 
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
            description: "Tailored blazer with gold buttons",
            alt: "Navy blue blazer with gold button details"
        },
        { 
            id: 7, 
            name: "Leather Legend", 
            price: 799, 
            image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=400&h=400&fit=crop",
            description: "Genuine leather jacket with premium finish",
            alt: "Black leather jacket on hanger"
        },
        { 
            id: 8, 
            name: "Winter King", 
            price: 699, 
            image: "data:image/jpeg;base64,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",
            description: "Luxurious winter coat with fur lining",
            alt: "Luxurious winter coat with fur collar"
        },
        { 
            id: 9, 
            name: "Casual Elite", 
            price: 449, 
            image: "data:image/jpeg;base64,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",
            description: "Premium casual jacket for everyday wear",
            alt: "Stylish casual jacket in neutral tones"
        },
        { 
            id: 10, 
            name: "Business Crown", 
            price: 549, 
            image: "data:image/jpeg;base64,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",
            description: "Professional business jacket with modern cut",
            alt: "Professional business suit jacket"
        }
    ],
    watches: [
        { 
            id: 11, 
            name: "Golden Crown", 
            price: 1299, 
            image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop",
            description: "18K gold-plated luxury timepiece",
            alt: "Gold luxury watch with elegant dial"
        },
        { 
            id: 12, 
            name: "Diamond King", 
            price: 2499, 
            image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=400&h=400&fit=crop",
            description: "Watch with genuine diamond accents",
            alt: "Luxury watch with diamond details"
        },
        { 
            id: 13, 
            name: "Sport Royal", 
            price: 899, 
            image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
            description: "Premium sports watch with smart features",
            alt: "High-end sports watch with black dial"
        },
        { 
            id: 14, 
            name: "Classic Heritage", 
            price: 1599, 
            image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTExMVFhUVFRYYGBgXFxUXGhYXFRgXFxUYFxgYHSggGRolHRcVITEhJSkrLi4uFyAzODMtNygtLisBCgoKDg0OFxAQGi0lHyUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIANkA6AMBIgACEQEDEQH/xAAcAAACAgMBAQAAAAAAAAAAAAADBAIFAAEGBwj/xABBEAACAQIEAwUECAUDBAIDAAABAhEAAwQSITEFQVETImFxgQYykaEUI0JSscHR8AdicoLhM1OSJENj8aLCFXOy/8QAGQEAAwEBAQAAAAAAAAAAAAAAAAECAwQF/8QAIREBAQACAgMBAQADAAAAAAAAAAECESExAxJRQWEycZH/2gAMAwEAAhEDEQA/APOWsRqp0ra6b7eO3xpOxjCOdWeFxytodJ06j1FZ9temK0xHwPPyoqMR+hqf0USIII6foeVaYaiQfAHf486zsaSiZQfAnkamjEabeHKh+IOvzrec8xp0NSswCDv1rfZnlrvpQ1UHat27pXQ/GkBFxA0DjT9862cISM1sz4cxFSbvDrz+NL5yh005TTCJvT7wIPOosCIO486buX7bxmWDtmGx8xS9+wV2grG4MjXx5UyLsx5T1rDenf8AfnRAVbQnWoPpyPTURTJpkj/FCxY7qIQSXJOhIMEEKNvCZ8aYFoMQtsxmKiD1MAU9w22t7FPmX6pBAM/ZXuqAfIGhUCxdhOyAOaQBGZTIEbSsg+c1SuBHvCZJ9NB8at+JOqswVjCsVXrEAsTO8SAD51WPiJ3g+YorXGFSSK1buDMsmACCdY0maLcRDJC8uRI/Oh2ioJiJCE6yekQeXKkdNXMYxz3B9rMvkHGgj0PzrLioVtqfsoJ/qbvt82j+2l3Zsq96Rcg9IglT+JouKDZiY1JJiNJJnSmyzqVzCQO7setAewJmCPEbeFEw2Lgw0jzptk2b5jbyNVGVL4XGtb3BI6j8xV5aspfXMGBPRdD6iqs2tDJ94RPnSwslWzI2U+on15etMjWI4e6nMsgfD8KguOI0YR56g+oqzwHFlYdneEHk3XyigYvAMklRmU/H1pBA2A/egen71rVKWXKGVmNyD+FZQbntRREbpTS5H/lPyNBv4UryqkaNYfFkc6ucLxBWGVgCNN9x4g8jXL5iN6Pbu9KmnK6+1YB93vzsDAZesHn5UHEIASIOnJhD+lU+E4iy86u7HEEux2igt97Y/HnUa+NJQLZB05+MgiiZtDmE8tN9KYxOF6SycmB7yDoev4UmSQYmR1E6cxIpKYw0kGQaIlydDS7PrJMHqOfnUro+98R8qAI6CNOvP51GzeZDsYPI84/GhMx3G373qaX+vPrtQErjK+q908xt6gVoXiO62oFbNpSDGh5DlUVuEaEeGs+GoPhQEUZVOcHYMQDyMQvzPyqz9m7eS0zM0lp26CefxPrVLxR07wEwYHIHTXSnrz5LBy/cgfCN6qHpWYq6CFP3szn+9jH/AMQtKsalim7xH3QF/wCIA/KgE0NElJmBu2nry+YFDu5S5E5SJE8jAIgjx/Op4Z/rE8DNK24a4A2xbXynWgrTDWirKskwDr+ngJ/GnrOLjcafGksNf78kEqPORTjKr7agnluOunPlTY5fxO7hlYSD++lL2bjIdJj4/EVpA6arB8AY+INO4fFI8TCsNgYA+P5U0LHBNbuLK9xvDY+lauYaJOhmZE71UG2UOYAz4EfMGn8JxHk2vyYeQP5GgAtZkEAnTkR8hRMFxG5a7rDQ7ZtiPA/rTT4dX1TXryI6mlLlv7EaxvqDHiDpQNH71pLsZe43SJB6x1rKqbLXE2BZR05enKsoCqvYQitWMUy6bjoa9NxP8OL4nJdtPHmK5zi/sTirYJew0D7S94fLWjcL1yjnRbS5scp6Hb0NLX8KVO0Gp3cKVqdnGFdGGZeh/elGx2VzEb0a3e8aaNlH9wwfun8jSV7DFT0NHFHMW2B4s6c9qtrOKtXSCdG2kGJ8xEGuPF0jeipd5ipsVMnUXbGWdSJiCACp+O1LrpH2Z57qes7iksHxdl0MMOh1q1wuLtsGCyJiUJzLprs2o+NLS9lwMrawJ5iCp8o/xW2UzyjqKM6CYUFZ+zuvLY70GxucukE6E6/Ll50BvKRrIPz9Yoi3QYzCNvGhZddJB6Hz/wDdRdhBkRP4UjhI3ZuKMuaJbaY1Bn8Kfx95XVVG5YA6DadfzoGFwr5iUJ02jeDGuhnkOdCxbuCdp67H9+PzqpYv1pK80sT1JPxoTGtOCKgzGgbTsMQ4oWGiWJ+yDA6kmB+Z9Kgt2CD0M1q2vcYjUk69BGvxMn4URNpzABgpYDQmP38aZBQmVBVoE6kHxI9KBYtugDKfONdY1miJcRoW4Mh+8DI8NtqplbyO10gkOJAOrDf1orYNXAa2dt497nqRz3FQyXLe4zppJBBkeBHKstWFbW2xDgzA085FBN4XEBe5cX4TI/Sn7/DLbANb2PQwR0Gu9DN4NIuqsrGp1He6HdT8ahatlDKTB5aFWk6xyI9ZoNq3ca2YuAxycfrPyqztkMNwY9GpZLisQC5SCRB1gkRINK3cM6ElZgcx8/D8KRnr+EM7mPgPWKylcPjAdZIPXkfNfzFZTJ7AMS/M1uxjnXQNp0Oo8qBsaiaTULivAMLi9HUWbx2dfdPmOdeY+0nsrcw1wpcEc1Ye6w6g16k4nSmRaXFIcLdjMNbTndWG3odiKScsZXglzDldx61NMWRo3eXx/I113HOEG0c2WFLFGH3Li7r5Hcedc/iOGA7aUMrucEXw6P7h1+6d/TrSdzDlT0o17DMm4qVvFnZhmHjuPI1Uo4pUP1oqXTyNHNhW9wz4Hf8AzSr2ipo1KOYtsJxNhowkeNWVu8rrBAfTSfe9Dua5ZLpHhTVrExU3asbF8bROnycZWgDlQhbLQomTyI93p41YezfDr2LByx2asAWMmTocgA56ifA0lifalPpN7s7dpVns0gD3UGTNpuzQWJ/mqY1mtgFGtgydTvHlt5VW3L5Y6n1q1vWHud4i4fBbdwj4xVTiVCtBJGh0YFTtpoaW/wAbWI9qD/mhXLI3HwrVQLRqKaL/AFARpHM1K65IRYI8+eu/jpWronUedH9+4vgo+AH+aqIy4WF7CFfrLLCOnMwNdNutDt3EeQxyk8jtP5Vqw72zNth4prr125dCDTN29ZvashV51jUdNt6pi1at38OMy6p8jNMB7V8gqRYujwgH4DTassi7Z0Uh09Dp4TrHnRfolu7qoKOTtoNx9mR+5oGmW8YyjLeUakg6SDHPLy30IqVqyR3rLyJ91og/5qC9pb7riVmBI/e9EXCq/ew7AGNVB/XU+VJSLXEbuPayPO+s+h51pluWwCDmUGYA1EczA86l9NBGW4unxHzEiKmLbW1zWiSADpMxry5/iNKQL3ns3dVBR+ZEanXcQB06VlRv9m47y5XMQwIgz5CKymT1uTNSk86wN4VuZ1oaoP4daiHhkb7QZSD60YHlFCs2yzhQJBI/HSgBe1mFD4q/Z5Yi0jjwuKAQfmT6V5oDGlei+1OOjilm2p97Mp2PdtWwPmzD/ia4rjmECFHWctwEjzETHhBFF7RlN4ykLloEa1WYvhfNatFNSrO8MXKXbTKdRFEXF8mEjrz+NdDfsBtxVRi+Gc1qplD2WewG1Uz4cx6U7wT2YxGI7yAJaBg3bkqgI3C83bwUHxirv2T9lRC4nFKSra2bIJBvQY7RyNVsztGr8tNT6PguCveZTd0A0VQIVQNQiqug0+yOW/WtJui2d1TcEYYewmGw6NeKliXIKB2YkkwDPQDvbKKsOGcLxAlbfY2AoDFbKKCqmYLC2JE5W1O8HpXbYDgaIsEASII0PnygbnqfGqXintELOIxH/ThxaXD21LA9revXbjBUDnNltgMCMwGr/wAwmphE3yUAcJvCc2KfQSd9tfGTsaLd4VdAObEBlAk9qpyxruXERoa7L016DXXoK47D8VvXu0H0S1cW5fv27au62+5YypcV7oDq9xnLhVAAi23eMTT9Mfg98vrneMewtlxL4YIf9zCkJ6lPcPwrz/jnsbdshnRu2tDdlUh7f/7LepA/mEjyr3nhGJGJsriLWZM5IKvEq1tyjrIkHVW7xzA6EUHHcOS4ZP1V0HuuNCf6htB66g//ABqMvH8aYeazt8z5YAI1jSdxuaZs2QyhkzC5OWBOp3XKRzPTw9K9E9svYZmLtYUWsSNWRdLeIHMoNg3ht+UOEYEcMwZxVxV+kLbzjMJyXrncsgA6Ar2gJ/pas+m1sscVYvH/ALgysPtLsSOoGxo13ATl0MQe8sak6yfnSmFxTAS/eBMFtJlhznTkdjrAq0wzsolDK77GI/I+I9aq8M5NhWXKHvT0JWVJ208d+etNvhFuDPaYAiSyazI/l5mih7bkZoDEe6THUQr89eXyod6wUPdmdImQdjoANOkkD0qdq0ImNyHsr6gr7s6Ej5wdZ012qeK4QDNzDv3ROgBBBHLqPLQ7VtcSl1ct49ncHumCwblqDy1+VDOEdGBtCddhr3QDMGNQemn6my0BfxJBy3xv9sD5EbGOca1G5ZKjtLbkrI3IMfp8qctYq3cPfCowO8c+jaQdvHakruDuWXZkP80akEHnC/pG+vKqS129tzDAK/USresDv1lFOJsX5lRbdjqRqkjmOnPnWUB6mTpWCtlCOVGXD6SSB58/Ic6GoTL+FM4d1tI15yFCAkEmACNSxPJV3J6xvtS+O4tYw1stfuBF6H3mI5KBr8Nf6d64DH8XxHF7gs2l7LDKZbYZlXUFzsoAEhdhuZOtIxOEYs3sTiOIEHs7YK2c0yTJyCOrOZI5Z25LReO68PwzxBzZR191ifwSrEWra2G7If8AT4eUtn/fxTKVUid1SWPoxMEkCm9s7otphcKN7ds3H8GvZQoPjkRT/fSl3S8nGKjR6lnpVXqWelY5R89Wfs7w5bzs9wE2bIDOBpnYn6u0DyzEGTyUNtpVGXr0bgnD8luzZjUL213qbl0AqvmEyL6miY7ujn1c8GwDXH7R4ztEaQAPsoo+zoNB9kAnztGxT2MWtizaBTs3uuJBNx7rqttbct9UubtGJO+RzBOpuOE4bIsnc+W+mb4kab6Ba1j+FWLguZ7Ym4qh2WVci2Ztw6Q0qTIIMjlXTJpFu0eFcTuuXXEWDYdAG/1FuIyNIDK4jmpBBAI061C7wm0zZlVgTfXEN3iBcuooVSwYEwAqwAAO6CNqRxXDrlm12lgu91IYLeuNdNxVB+qZnJgwTlI2bwLZneE8bTEoCkpcNtbmS4rAhWJAMaSJVhIPKq1xtO+dLKW6L8T+lU2M9nrDKFyNbCzl7Mh1SSWMWritbOpJ9w71K7cvWS1xgHTotwKBLRrmUFiAdyddIAotvjtoxnz2pMfWqU3BImdpAJ16GkawwyhUVVMhQADprGmsACfICqq7xNbuKfCIDKWe0e6pH1ZZiiqAVILGCeY7pBGkVZBge+hB8iIbwMc/H8qBhMEi3Lt8Fi14IDmjui0GCosAEAFmMGdSaATv4IOgssSGSBbctLZgNJJ1MgHUzMNO2vnn8SrN98OjAqFtXIvKVmGjKrE6nLqfEZwZ109Rx1vTMIBXnEwsgk+kBv7apuN4VbhGYdzEo1pxyDgHX0hj/YKzzn608d/Hg2GtgFY7jE6EN9W0Aczz6mOdNi1kYwMjaiCY166afH5Uk9zsblyxcUNkuEMp0MiRIYCVMdKs8LJUqjdqpibbRmGokLp3uXu/Desdt5G5GgdYmNdwdeoJAJ25zFHYlZ+3b3gkZl/pP2vAf5NDS3PdUNMx2dwGGk7A+MbGa3dCqYJK67mYk9TBj9nYigxjbVl7pzDSAZjfmp8+VLW3e0YRiRrpyg8gCdee0HwNTeR7wynYOI16jfUeBo1u6dM8SDo6jQ6E95eR+W9MItlursBttEAjwiNfEUt21y2Y7hHKdV9PunxFMPYEhgYmNROg20gwRHLbz2oYuScr8+YEqSeoOx08fSmkG+lu7zNt9AQ+k9O+Br66+cVqpPgRrqR4AAj9+Eax61lUnh1WL/iXhl1XtLh/lUKD6tr86oMZ/EDF3yUwtoW50kA3H9SdB61yVm/OlvCgnxD3Px0p/wCjYpl+sdbFvoSEH/Fd6WtNN2p3bKh+1xt4u/8Atq2e4fAnZBV7gHvX075GEwK94qsqbgXaWiW89ugmqXAjD2z9Wnb3Or6IvjlO/wDcauMFfN987ur5IYlp+j2jsNBreuTAW2okn1NTeVTjl0NzjNu3aW/cULZtAjCYYwGuGdbjjcLtJ5AADU1wmMx73rj3bhl3aWOw8AByAEADoBVh7ZNku9kxZrw715ny5lYj6uz3e6uRDqqyAzkScs1RI1VJpj5c93RsNW89Lhq3NLTFYcLs9rftWz9u4i/8mAr1vh2GF17hOb6x2PcZkIAMWyGUhlg9nsZ0ryb2YuAY3CzzxFoepcR84r2X2fSMn9K8/wCa1NVhOVX/ABG9pMALmIwx7B7y2Vudxra3LJzhVE5nGW6MujEEQWGkg1ccPtsERH3GZiJnKC7G0k/ayqQJ5m2DRr2KRIzui5jC5mVcx6CTqfKpD3z/AEr+L1szFNcnjuGDAE4vDW3uQIu2ixY9jM/U5j3Sh1CjQgkdI6uhXb6roSJOw5nyG/I05dFZtnDscl62l202ZHUFT4H8D4UZ4jXbx2+deaPw/HDGsMMGt2zfZ+1S6OzFph3rZw57qvmkk5ZLSfGuhv8AsZbumb9y7e8Hd2HorEqPQVVxxn6Ut+Lb/wDNYO19Ut6yCJ+rtspYTqfq0k7+FV/EfaYW4KI+Rmlne3ci2IOYm3o5ki2NgBnJJ0gvYDgGHsiEtqB5fltTwtgMsADuv+KUtw+XCcA4zxG9ctkN2lu5m7QvbBtoMpbNadUtyCYUJmuEAyTXRvbf6OwdyzJdttJAEDOEYCANNH1131Jq1t8MsrcN5bNtbrCGuBFDsNDBcCSNBpPIUriP9O9qfsjURqbzjTTXepy5lVjxY+f/AOKNvJxK7H2xbueroCfnXP4bGEGuh/i7dDcQMcrNkHzyA/mK41XrKY7kaZZayrtMFxJSAHXOBtyKnqrctuhHhTdm8o93vDl2hUFdgArKNtp01iuMsYogb1Z4bHVFxaTPbo8hQwJ1E5DqI1UwCJjxBMieVEthXkKQCJlTBkggjLJA05QeXM1UrjBpObf7JiOv75U4cWziWVLm5LZcrAfzBd9/HblQd/iRQq3dMdVmBuCNxoYJkETrpPLT3g3dZShg7iJGukH/ACAeYrMxZDkYukHfvGByMmZ31BgRQ1uyuUwRoYiYO8gkwPgPWgNC8yiCMygTIMkDmddY85HiKypI8DLq3MgwGGuujASOfp8cppUV32hvtoLmUdEUL+Aml+wuv3mB/qcx+OtWNzHEbdhb/pEn86WS8ruBF2+7GAolZPgFlj6GhWvtG4Vg2uXBbVGvN/tqNPM6gAD7zGBXbcG7jXDbZL2IsIO8kGxhS57O3bw/K9inYhBc0VZJEhao8TwzEZFwucLduanC2YVbSASXxdyeQ1hiYGpI2q49m8VawzTZIfD4JGxN64QR9IxMdnYifdXOwS2DrHaNuRBPp2fjkvafh7YfE3LbMGYQSwJIYsJYydTJk+tV6PVr7bOfpZQmWtWrFtz/AORLKdr8HLj0qmWrc+XdMhqlmoANSBpJMWMX2Vy3d/2rtu5/wdW/KvdsCzAkIquVukasVAQt2gYEK0nKEgaSTEjevALgkEdRXr/sFxQXcNZYmWCixcnWLtgdxmnfMmRv7YonFV3Kv+P4XENeuHsGvI9vJZa39FYIGAzrft4iA6lxOYT3dAAZJ6TD2RbFtRsEVNSW90d2WOp+1qdyRWsDdlY0leQ5DkPTb0nnSfEeN2bTm3dFxV7ua7kbskLzkz3B7pJU67AxqCRWqFjiLkDTckDYmOpgbwJPpVXgcN9Xne64SS4JIQx9920iRy0AFOXiXUANlJKkNEZhz0I0JBOlUX0Z747HEXOyspCqiMVa8EPcuG6Y7uikKkHTUmnAsLbW0BuWbqtbzgXSCrkGdSGHOWEjXQnY61bWLoZQw2InWqb6i3bt4SyQF0QQS2UAgmTrLH89Yq8156nw0+VIN0jj8W9tHupaa6VKDIhGYoHAusvUgFzl+12YA3FMZs2inTmw+YU8z48vOhYLiNm4zW7bhmthcwAOitOQgxBUwYIkd09KA572Tydveez9ITD27SKEupiVVnlmLf8AUMWNxAuUlQAc4JJOgfxuLy4UuwYFmLFXADDsRLCB/wCVR1nMKt8WSYQakkfmV59RJjkprzf+LntALdnsbbakBV5nKp97zZxM7EWvGozvGl4Tnby32uwl64zY0rNm5ca2jCTpaAtoWMQMwTTXWD0rnQs10XE+OucP9Ft3D2JS0DbGozoAS5J+1OnpFc6KMehnrbRWKIl7rW1frrW+zB2+FMjVrEnrNOWMWRqCQfA1UC2RUluHnU3FcydRYxysZuMwblcTef5gCJ8xrpzo90BgCWDz9tQwcTvMCTJ1nl1rmUv0xZxJGoJHiDFRpfsv7WHaJVsy9BowjmAdD6anxrKUw/ERpMqYiRsf6uvrWUyZd4RYTW7dVP5UJuOfWIHwqwwOPFnu2B9HV4GeM+JueCCZE+MetcpYRz7gM/yifnsKfwtiygJxN4id0tQ7t4ZvdX1Poamtsf8Ah9L97EE4TB2iouGXBILuFMl8Rd2CA6xoo51c271mzYyo3aYbC3O0u3dhjseR9TaSdTaSJ/pDEgZhQBeQWezZfoGDYBjbXvYvGAbAzBy+LZUEyAa5vj3GDiDbVbYs2LQK2bKkkIpPeYk6u7HUudTHhVYzac8pj/slcus7M7kszsWZjuzMSWJ8ySamtQRaKFqq5UlqUViip5anZhmuq/h/j2ttdDBjh27MXWH/AGnJbsrnWZVtYO3lXLstdJwziDYTBZlWReN0tI0b/tWhMa5WVmjo560suZwvDt7DgeINkYwXu21LZEy/WiO6yFiBlaAN9DH3dWLfDHbGHEm6rJ2aKLTqWNhgDLWiGygvIloJIGhivIvZf2vYZUuSCplCp1Wdyhb5q0g/OvUuEcdt3ACXVDPvju22J0IJMm0x0OR9CYgneqwz3xeyzw/Z06VwIMxHOdvWaplxli9dRVF5jBKMbN/sSBqfrGXKVOhGsHSN6cxLLctvZuCM6Oj5SJUMsHrrDAiM1VXCMETiRi+2w2R7ERYQ2/pGdldb1yWMwJy7/wCo3egxWrNepZIAC5BBJHcOhaZjvabn41V4bj2FuXOyN8dpmKi3c+rLkEibasB2qmJBGYEVc3Nj3ssgw2mhOx10rmOD4bEJikz3MKttbL5lw5uF8SZQdq9qIt5T9qWPfgmDQHQ47ApeTI+bLIMKzL7pkA5SJXqpkHmDVJwjCXMK1+7fuZ2xF8QApchTks4fOyIIUBYjKBLHU1cviiVzAhVie0JWB0knujl94+Fc37Q+1tnCgwSbjagCczGIlFbbTTtH5CBpAE5ZSdqxxt6O+0PGUwlpnuH6wiDljN3tQg1/1G05woG8CT4B7VcVa/dzNGbWYmBMaL0AAVR4LO5NPe03H7l589wjNrkQElbYO++7Hmx1PlXLkzqayluV20y1jNRECpZKkBUgtaMgGtdKhtTkVopNGwGl7rr+NF7IHYz4c6E1g8qiCR4UKlba3FaD9aML06MPWse1Oo1pG0tysoBWK3RobWC2GbdrjjwED4mYqx4XgrnvWlt2VG99+9lH8rNMnwUfCp3+P2/s22utyNw6D+waUniMTiMQQbjGBsOS+S7VHLb2wgnE71oSLedy3v3bhJuXj/8AS38zVelknU1Y2cABvqaL2NP20xyu6QFqpZKbNqo5KW0gBaIoqZt1sLSMB1q647xl2wGHwitCIVJWNM2rE/E1VstDVdT4A7661N+tPFN3RGGHn4aVc8J9pXsa95W2zbqw6Mv6RQEQZx0rWPwQHumai5buq6p49Tcdjwn2+tyM1ooRGtkgqY/8T6Bd5UHad66LBfxGwqkTdMDQKbd62I02KBtNJ/cV4zdwsefwoBDda1xy+VjlhP2PeT/EfALBBWQIGU4gmNOlnwHOksX/ABEsypt2ixVSqt2YlQcpID33JAJVdk1yjpXiUv8A+qIriNSfWqtyvVRZjPx6RxX23xF+YbLlBJKzddQNznIhBHRR51xeL4kTOWZO7MSWJ6knUnzq445j71myOHtYFoKtti+XK15I7pYzDAtqD/LFc1lrOYb5yGWeuIAwJ1NZkpkJWZK12xAC1ICjdnWZKNgMLWwtFCVIJQA1SpGyDR1t0QJU7CuuYM8qWMjwq7ihXrIPKn7Gq84O/wAa3U72FI2rKrY2v7OBRdhTIt1IVJRWNtAeSo9nTAFZlpAobVDNunslRKUbBHJWZKaKVELT2Ct0QCTyFBtsAoLLvrGuu4/GiY0yQg8z+VSy5mgaqsx8elTa7PBhqbbU5trfr/7NFyDxHmKKlg9K0bEbTNLToBuYURtPiP0qvuYQE6U8VeQANToKZs4djcyjvGdth4anTWq1am2K63wkjW4Qg5TufIUPieHtqkprJABO8zyHlrJq1vWpdVWAxYA5+ROnLlM9aqsWVLkJ7q90H7xHvN6mfSKudufyXUQckqCXZjtLEmFXRFWdgJbSohKmgoqpR05bd0HJUhbplbNHSx4UbBNbVb7GrAWKmLFGwrBYNTFmrE2a0LVLYJC3WEUy9uhOKNguxqBFGIobCgAsKyttWUwuFNEUUNaItTQJI6VlYDUhUhGKiwqZqJoARqBNFNK4ttl5sfkN6FY4+1kKld8wJLwZ5CDtPwFWOHw2nT986XRDMaQJA8pMU5MDcUR6E46Tbu6aGhveHOgPcGwMmhXSBv3m6U9gwGhS0anRfLmfwq1wOEFu32jc9Sdv3Fc/2zE7QNo8DvVhcD5RaUh1fTK26kg/GrxuuUZ88AY9yEa82XPcYpbyzygs/jCgDzaqi2nKneI4jtGEQEtqEQf/ANN6tPyqKJTcnky3dI27dNWrIOlYi05ZSptZst4fwoos0yiVLJUbMt2dbKCj5awCgFmt0Nkptl+FBuCgidwUF1pt1oD0wUdaE4pl1oLiqBcisqT1lMlmKmKgpqQNSBRUqGDW5pGmTUSa1NRpBuaRvXgSVOzd1YOsj8NacY8uulCQqWYBSFAEHaT1/GnI38M52lccaKwywN/DzAoDW1OxJ8mH6UO8529KARRqOqUa4wUaCPHc1DN4zUrd05cx2GnryoTX0Y6gjypap7h7B948p/H/ADRLl7Kr3SuV37idcx0Y6dFn4ikLVkaFLpkHaBPpUr9zMQJJFsZRPX7X6elXix8uepsO0kACmVWhqKMgpuIVBTtkUpaWnbC1NM3brZFYtSDVBoFa0dKlNRIoATGhsKMaG1MgXFAZaYahOKcBa4tLuKbel3FUCzitURxWUyOA1KoVKkEga3NQFYfzpBPNWTUBUjsaRsLxJiYGnmdBQGaLYzaOdx06Ud/cb+38DS3Eve9KqOrx9QqWrWeomh3aWm2zLMBbjmTPprSmXpvRX98VmD/1R/VRZohVce9lhgvSCWnuz++VatJH+edDvf6h/rP50cVU6cvmvOhUFHQUIUVKGI1sU5aFL2qaw9TTHUVI1iVs1IRqJqRodARNDaitQmoCDUFzRTQWqoAmoLUZqFcpgFhWVJ6ymT//2Q==",
            description: "Vintage-inspired luxury watch",
            alt: "Classic vintage-style watch with leather strap"
        },
        { 
            id: 15, 
            name: "Modern Monarch", 
            price: 1099, 
            image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=400&h=400&fit=crop",
            description: "Contemporary design with traditional craftsmanship",
            alt: "Modern minimalist watch with silver case"
        }
    ]
};

// Cart State
let cart = [];
let cartCount = 0;

// DOM Elements
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCountElement = document.querySelector('.cart-count');
const paymentModal = document.getElementById('paymentModal');
const successModal = document.getElementById('successModal');
const imageZoomModal = document.getElementById('imageZoomModal');
const zoomedImage = document.getElementById('zoomedImage');

// Initialize the shop
function init() {
    renderProducts();
    updateCartCount();
}

// Render Products with Real Images
function renderProducts() {
    Object.keys(products).forEach(category => {
        const grid = document.getElementById(`${category}-grid`);
        grid.innerHTML = products[category].map(product => `
            <div class="product-card">
                <div class="product-image" onclick="openImageZoom('${product.image}', '${product.alt}')">
                    <img src="${product.image}" alt="${product.alt}" loading="lazy">
                    <div class="image-overlay">
                        <i class="fas fa-search-plus"></i>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">$${product.price}</p>
                    <p class="product-description">${product.description}</p>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    });
}

// Add to Cart
function addToCart(productId) {
    const product = findProduct(productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showNotification(`${product.name} added to cart!`);
    
    // Add animation effect
    animateAddToCart(productId);
}

// Find Product
function findProduct(productId) {
    for (let category in products) {
        const product = products[category].find(p => p.id === productId);
        if (product) return product;
    }
    return null;
}

// Update Cart
function updateCart() {
    renderCartItems();
    updateCartTotal();
    updateCartCount();
}

// Render Cart Items
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999;">Your cart is empty</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image" onclick="openImageZoom('${item.image}', '${item.alt}')">
                <img src="${item.image}" alt="${item.alt}" loading="lazy">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

// Image Zoom Functions
function openImageZoom(imageSrc, altText) {
    zoomedImage.src = imageSrc;
    zoomedImage.alt = altText;
    imageZoomModal.style.display = 'block';
}

function closeImageZoom() {
    imageZoomModal.style.display = 'none';
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update Cart Total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Update Cart Count
function updateCartCount() {
    cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = cartCount;
    cartCountElement.style.display = cartCount > 0 ? 'flex' : 'none';
}

// Toggle Cart
function toggleCart() {
    cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
}

// Close Cart
function closeCart() {
    cartModal.style.display = 'none';
}

// Proceed to Checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    closeCart();
    openPaymentModal();
}

// Payment Modal Functions
function openPaymentModal() {
    paymentModal.style.display = 'block';
}

function closePaymentModal() {
    paymentModal.style.display = 'none';
    document.getElementById('paymentForm').innerHTML = '';
    document.getElementById('paymentForm').classList.remove('active');
}

function selectPayment(method) {
    const paymentForm = document.getElementById('paymentForm');
    let formHTML = '';

    switch(method) {
        case 'card':
            formHTML = `
                <div class="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" maxlength="19">
                </div>
                <div class="form-group">
                    <label>Cardholder Name</label>
                    <input type="text" placeholder="John Doe">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="form-group">
                        <label>Expiry Date</label>
                        <input type="text" placeholder="MM/YY" maxlength="5">
                    </div>
                    <div class="form-group">
                        <label>CVV</label>
                        <input type="text" placeholder="123" maxlength="3">
                    </div>
                </div>
                <button class="pay-now-btn" onclick="processPayment('Credit Card')">
                    Pay $${cartTotal.textContent}
                </button>
            `;
            break;
        case 'paypal':
            formHTML = `
                <div class="form-group">
                    <label>PayPal Email</label>
                    <input type="email" placeholder="your@email.com">
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" placeholder="••••••••">
                </div>
                <button class="pay-now-btn" onclick="processPayment('PayPal')">
                    Pay with PayPal $${cartTotal.textContent}
                </button>
            `;
            break;
        case 'apple':
            formHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <i class="fab fa-apple-pay" style="font-size: 4rem; color: #000;"></i>
                    <p style="margin-top: 1rem;">Touch ID to pay with Apple Pay</p>
                    <div style="width: 60px; height: 60px; border: 2px solid #000; border-radius: 50%; margin: 2rem auto; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-fingerprint" style="font-size: 2rem;"></i>
                    </div>
                    <button class="pay-now-btn" onclick="processPayment('Apple Pay')">
                        Authenticate & Pay $${cartTotal.textContent}
                    </button>
                </div>
            `;
            break;
        case 'google':
            formHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <i class="fab fa-google-pay" style="font-size: 4rem; color: #4285f4;"></i>
                    <p style="margin-top: 1rem;">Complete payment with Google Pay</p>
                    <button class="pay-now-btn" onclick="processPayment('Google Pay')">
                        Pay with Google Pay $${cartTotal.textContent}
                    </button>
                </div>
            `;
            break;
    }

    paymentForm.innerHTML = formHTML;
    paymentForm.classList.add('active');
}

// Process Payment
function processPayment(method) {
    // Simulate payment processing
    showNotification(`Processing ${method} payment...`, 'info');
    
    setTimeout(() => {
        closePaymentModal();
        showSuccessModal();
        clearCart();
    }, 2000);
}

// Success Modal
function showSuccessModal() {
    successModal.style.display = 'block';
}

function closeSuccessModal() {
    successModal.style.display = 'none';
}

// Clear Cart
function clearCart() {
    cart = [];
    updateCart();
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 5000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Animate Add to Cart
function animateAddToCart(productId) {
    const button = event.target;
    const originalText = button.textContent;
    
    button.textContent = '✓ Added!';
    button.style.backgroundColor = '#4CAF50';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
    }, 1000);
}

// Utility Functions
function scrollToProducts() {
    document.querySelector('.products-container').scrollIntoView({ behavior: 'smooth' });
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === paymentModal) {
        closePaymentModal();
    }
    if (event.target === successModal) {
        closeSuccessModal();
    }
    if (event.target === imageZoomModal) {
        closeImageZoom();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', init);
