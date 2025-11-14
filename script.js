// Data film dengan thumbnail dan trailer YouTube IDs
const movies = [
    {
        id: 1,
        title: "Dune: Part Two",
        year: 2024,
        rating: 8.7,
        genre: ["sci-fi", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        description: "Petualangan Paul Atreides berlanjut saat dia bersatu dengan Chani dan Fremen dalam perjalanan membalas dendam terhadap para konspirator yang menghancurkan keluarganya.",
        duration: "2h 46m",
        director: "Denis Villeneuve",
        type: "movie",
        trailerId: "U2Qp5pL3ovA"
    },
    {
        id: 2,
        title: "Oppenheimer",
        year: 2023,
        rating: 8.3,
        genre: ["drama", "thriller"],
        poster: "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_FMjpg_UX1000_.jpg",
        description: "Kisah tentang J. Robert Oppenheimer dan perannya dalam pengembangan bom atom selama Perang Dunia II.",
        duration: "3h 0m",
        director: "Christopher Nolan",
        type: "movie",
        trailerId: "uYPbbksJxIg"
    },
    {
        id: 3,
        title: "Spider-Man: Across the Spider-Verse",
        year: 2023,
        rating: 8.7,
        genre: ["action", "animation", "sci-fi"],
        poster: "https://m.media-amazon.com/images/M/MV5BMzI0NmVkMjEtYmY4MS00ZDMxLTlkZmEtMzU4MDQxYTMzMjU2XkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_FMjpg_UX1000_.jpg",
        description: "Miles Morales kembali dalam petualangan melintasi multiverse Spider-Man yang harus menyelamatkan orang yang dicintainya.",
        duration: "2h 20m",
        director: "Joaquim Dos Santos",
        type: "movie",
        trailerId: "shW9i6k8cB0"
    },
    {
        id: 4,
        title: "John Wick: Chapter 4",
        year: 2023,
        rating: 7.7,
        genre: ["action", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
        description: "John Wick mengungkap jalan untuk mengalahkan The High Table. Tapi sebelum dia bisa mendapatkan kebebasannya, Wick harus menghadapi musuh baru dengan aliansi kuat.",
        duration: "2h 49m",
        director: "Chad Stahelski",
        type: "movie",
        trailerId: "qEVUtrk8_B4"
    },
    {
        id: 5,
        title: "Avatar: The Way of Water",
        year: 2022,
        rating: 7.6,
        genre: ["sci-fi", "action"],
        poster: "https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGdeQXVyMjQxNTE1MDA@._V1_FMjpg_UX1000_.jpg",
        description: "Jake Sully dan Ney'tiri membentuk keluarga dan melakukan segala yang mereka bisa untuk tetap bersama. Namun, mereka harus meninggalkan rumah mereka.",
        duration: "3h 12m",
        director: "James Cameron",
        type: "movie",
        trailerId: "d9MyW72ELq0"
    },
    {
        id: 6,
        title: "Top Gun: Maverick",
        year: 2022,
        rating: 8.2,
        genre: ["action", "drama"],
        poster: "https://m.media-amazon.com/images/M/MV5BZWYzOGEwNTgtNWU3NS00ZTQ0LWJkODUtMmVhMjIwMjA1ZmQwXkEyXkFqcGdeQXVyMjkwOTAyMDU@._V1_FMjpg_UX1000_.jpg",
        description: "Setelah lebih dari 30 tahun, Maverick masih mendorong batas sebagai pilot uji coba top, dan harus menghadapi masa lalunya saat memimpin lulusan Top Gun.",
        duration: "2h 11m",
        director: "Joseph Kosinski",
        type: "movie",
        trailerId: "qSqVVswa420"
    },
    {
        id: 7,
        title: "The Batman",
        year: 2022,
        rating: 7.8,
        genre: ["action", "crime", "drama"],
        poster: "https://m.media-amazon.com/images/M/MV5BMDdmMTBiNTYtMDIzNi00NGVlLWIzMDYtZTk3MTQ3NGQxZGEwXkEyXkFqcGdeQXVyMzMwOTU5MDk@._V1_FMjpg_UX1000_.jpg",
        description: "Ketika seorang pembunuh membunuh elit Gotham dengan serangkaian sadis, Batman harus menyelidiki korupsi tersembunyi di kota itu.",
        duration: "2h 56m",
        director: "Matt Reeves",
        type: "movie",
        trailerId: "mqqft2x_Aa4"
    },
    {
        id: 8,
        title: "Black Panther: Wakanda Forever",
        year: 2022,
        rating: 6.7,
        genre: ["action", "drama", "sci-fi"],
        poster: "https://m.media-amazon.com/images/M/MV5BNTM4NjIxNmEtYWE5NS00NDczLTkyNWQtYThhNmQyZGQzMjM0XkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_FMjpg_UX1000_.jpg",
        description: "Rakyat Wakanda berjuang untuk merangkul masa depan mereka di tengah-tengah duka cita mendalam atas kematian Raja T'Challa.",
        duration: "2h 41m",
        director: "Ryan Coogler",
        type: "movie",
        trailerId: "RlOB3UALvrQ"
    },
    {
        id: 9,
        title: "Avengers: Endgame",
        year: 2019,
        rating: 8.4,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_FMjpg_UX1000_.jpg",
        description: "Setelah peristiwa menghancurkan dari Infinity War, Avengers yang tersisa harus melakukan upaya terakhir untuk mengalahkan Thanos.",
        duration: "3h 1m",
        director: "Anthony Russo, Joe Russo",
        type: "movie",
        trailerId: "TcMBFSGVi1c"
    },
    {
        id: 10,
        title: "Joker",
        year: 2019,
        rating: 8.4,
        genre: ["drama", "thriller", "crime"],
        poster: "https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWE0ZDctN2ZiYTk2YmI3NTYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg",
        description: "Pada 1981, seorang komedian gagal yang mengarah pada kehidupan kejahatan dan kekacauan di Gotham City.",
        duration: "2h 2m",
        director: "Todd Phillips",
        type: "movie",
        trailerId: "zAGVQLHvwOY"
    },
    {
        id: 11,
        title: "Inception",
        year: 2010,
        rating: 8.8,
        genre: ["action", "sci-fi", "thriller"],
        poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg",
        description: "Seorang pencuri yang mencuri rahasia perusahaan melalui penggunaan teknologi berbagi mimpi diberikan tugas mustahil untuk menanamkan ide ke dalam pikiran CEO.",
        duration: "2h 28m",
        director: "Christopher Nolan",
        type: "movie",
        trailerId: "YoHD9XEInc0"
    },
    {
        id: 12,
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0,
        genre: ["action", "crime", "drama"],
        poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg",
        description: "Ketika Joker mengancam Gotham City, Batman harus menghadapi salah satu ujian terbesar dalam perjuangannya melawan kejahatan.",
        duration: "2h 32m",
        director: "Christopher Nolan",
        type: "movie",
        trailerId: "EXeTwQWrcwY"
    },
    {
        id: 13,
        title: "Pulp Fiction",
        year: 1994,
        rating: 8.9,
        genre: ["crime", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg",
        description: "Kehidupan beberapa orang - termasuk gangster, petinju, dan perampok - bersinggungan dalam serangkaian cerita kriminal di Los Angeles.",
        duration: "2h 34m",
        director: "Quentin Tarantino",
        type: "movie",
        trailerId: "s7EdQ4FqbhY"
    },
    {
        id: 14,
        title: "The Shawshank Redemption",
        year: 1994,
        rating: 9.3,
        genre: ["drama"],
        poster: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_FMjpg_UX1000_.jpg",
        description: "Dua orang narapidana menjalin ikatan selama beberapa tahun, menemukan penghiburan dan penebusan akhir melalui tindakan kesopanan umum.",
        duration: "2h 22m",
        director: "Frank Darabont",
        type: "movie",
        trailerId: "6hB3S9bIaco"
    },
    {
        id: 15,
        title: "The Godfather",
        year: 1972,
        rating: 9.2,
        genre: ["crime", "drama"],
        poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
        description: "Patriark tua dari dinasti kejahatan organized crime mentransfer kendali kerajaan rahasianya kepada putranya yang enggan.",
        duration: "2h 55m",
        director: "Francis Ford Coppola",
        type: "movie",
        trailerId: "sY1S34973zA"
    },
    {
        id: 16,
        title: "The Marvels",
        year: 2023,
        rating: 6.5,
        genre: ["action", "sci-fi", "adventure"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/9GBhzXMFjgcZ3FdR9w3bUMMTps5.jpg",
        description: "Carol Danvers, Kamala Khan, dan Monica Rambeau harus bekerja sama untuk menyelamatkan alam semesta.",
        duration: "1h 45m",
        director: "Nia DaCosta",
        type: "movie",
        trailerId: "wS_qbDztgVY"
    },
    {
        id: 17,
        title: "Guardians of the Galaxy Vol. 3",
        year: 2023,
        rating: 8.0,
        genre: ["action", "sci-fi", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",
        description: "Peter Quill masih berduka atas kehilangan Gamora dan harus menyatukan timnya untuk melindungi alam semesta.",
        duration: "2h 30m",
        director: "James Gunn",
        type: "movie", 
        trailerId: "u3V5KDHRQvk"
    },
    {
        id: 18,
        title: "Fast X",
        year: 2023,
        rating: 6.8,
        genre: ["action", "crime", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/fiVW06jE7z9YnO4trhaMEdclSiC.jpg",
        description: "Dom Toretto dan keluarganya menghadapi musuh paling mematikan yang mereka temui.",
        duration: "2h 21m",
        director: "Louis Leterrier",
        type: "movie",
        trailerId: "eoOaKN4qCKw"
    },
    {
        id: 19,
        title: "The Flash",
        year: 2023,
        rating: 7.2,
        genre: ["action", "sci-fi", "adventure"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg",
        description: "Barry Allen menggunakan kekuatannya untuk melakukan perjalanan waktu dan mengubah masa lalu.",
        duration: "2h 24m",
        director: "Andy Muschietti",
        type: "movie",
        trailerId: "hebWYacbdvc"
    },
    {
        id: 20,
        title: "Transformers: Rise of the Beasts",
        year: 2023,
        rating: 7.1,
        genre: ["action", "sci-fi", "adventure"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/gPbM0MK8CP8A174rmUwGsADNYKD.jpg",
        description: "Autobots dan Maximals bersatu melawan ancaman baru dari planet lain.",
        duration: "2h 7m",
        director: "Steven Caple Jr.",
        type: "movie",
        trailerId: "itnqEauWQZM"
    },
    {
        id: 21,
        title: "Mission: Impossible - Dead Reckoning Part One",
        year: 2023,
        rating: 7.8,
        genre: ["action", "adventure", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
        description: "Ethan Hunt dan tim IMF harus melacak senjata mengerikan yang mengancam umat manusia.",
        duration: "2h 43m",
        director: "Christopher McQuarrie",
        type: "movie",
        trailerId: "avz06pdqSMI"
    },
    {
        id: 22,
        title: "The Super Mario Bros. Movie",
        year: 2023,
        rating: 7.5,
        genre: ["animation", "adventure", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
        description: "Seorang tukang ledeng bernama Mario melakukan perjalanan melalui dunia bawah tanah.",
        duration: "1h 32m",
        director: "Michael Jelenic",
        type: "movie",
        trailerId: "TnGl01FkMMo"
    },
    {
        id: 23,
        title: "Barbie",
        year: 2023,
        rating: 7.8,
        genre: ["comedy", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
        description: "Barbie dan Ken mengalami krisis eksistensial di dunia nyata.",
        duration: "1h 54m",
        director: "Greta Gerwig",
        type: "movie",
        trailerId: "pBk4NYhWNMM"
    },
    {
        id: 24,
        title: "Spider-Man: No Way Home",
        year: 2021,
        rating: 8.2,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
        description: "Peter Parker meminta bantuan Doctor Strange ketika identitas rahasianya terungkap.",
        duration: "2h 28m",
        director: "Jon Watts",
        type: "movie",
        trailerId: "JfVOs4VSpmA"
    },
    {
        id: 25,
        title: "Doctor Strange in the Multiverse of Madness",
        year: 2022,
        rating: 6.9,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
        description: "Doctor Strange melakukan perjalanan berbahaya ke multiverse dengan bantuan ally misterius.",
        duration: "2h 6m",
        director: "Sam Raimi",
        type: "movie",
        trailerId: "aWzlQ2N6qqg"
    },
    {
        id: 26,
        title: "Thor: Love and Thunder",
        year: 2022,
        rating: 6.2,
        genre: ["action", "adventure", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg",
        description: "Thor memulai perjalanan yang tidak seperti sebelumnya - pencarian kedamaian batin.",
        duration: "1h 59m",
        director: "Taika Waititi",
        type: "movie",
        trailerId: "Go8nTmfrQd8"
    },
    {
        id: 27,
        title: "Black Adam",
        year: 2022,
        rating: 6.3,
        genre: ["action", "fantasy", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/pFlaoHTZeyNkG83vxsAJiGzfSsa.jpg",
        description: "Hampir 5.000 tahun setelah dia dianugerahi kekuatan maha kuasa para dewa Mesir.",
        duration: "2h 5m",
        director: "Jaume Collet-Serra",
        type: "movie",
        trailerId: "X0tOpBuYasI"
    },
    {
        id: 28,
        title: "Jurassic World Dominion",
        year: 2022,
        rating: 5.7,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/kAVRgw7GgK1CfYEJq8ME6EvRIgU.jpg",
        description: "Empat tahun setelah kehancuran Isla Nublar, dinosaurus sekarang hidup dan berburu bersama manusia.",
        duration: "2h 27m",
        director: "Colin Trevorrow",
        type: "movie",
        trailerId: "fb5ELWi-ekk"
    },
    {
        id: 29,
        title: "The Matrix Resurrections",
        year: 2021,
        rating: 5.7,
        genre: ["action", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/8c4a8kE7PizaGQQnditMmI1xbRp.jpg",
        description: "Neo hidup kembali dalam matriks yang lebih berbahaya dan harus memilih lagi.",
        duration: "2h 28m",
        director: "Lana Wachowski",
        type: "movie",
        trailerId: "9ix7TUGVYIo"
    },
    {
        id: 30,
        title: "Dune",
        year: 2021,
        rating: 8.0,
        genre: ["sci-fi", "adventure"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
        description: "Putra keluarga bangsawan dipercayakan dengan perlindungan aset paling berharga di alam semesta.",
        duration: "2h 35m",
        director: "Denis Villeneuve",
        type: "movie",
        trailerId: "8g18jFHCLXk"
    },
    {
        id: 31,
        title: "No Time to Die",
        year: 2021,
        rating: 7.3,
        genre: ["action", "adventure", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/iUgygt3fscRoKWCV1d0C7FbM9TP.jpg",
        description: "James Bond meninggalkan dinas aktif dan menikmati kehidupan tenang di Jamaica.",
        duration: "2h 43m",
        director: "Cary Joji Fukunaga",
        type: "movie",
        trailerId: "BIhNsAtPbPI"
    },
    {
        id: 32,
        title: "Shang-Chi and the Legend of the Ten Rings",
        year: 2021,
        rating: 7.4,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg",
        description: "Shang-Chi harus menghadapi masa lalu yang dia pikir telah ditinggalkannya.",
        duration: "2h 12m",
        director: "Destin Daniel Cretton",
        type: "movie",
        trailerId: "8YjFbMbfXaQ"
    },
    {
        id: 33,
        title: "Eternals",
        year: 2021,
        rating: 6.3,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/bcCBq9N1EMo3daNIjWJ8kYvrQm6.jpg",
        description: "Ras abadi Eternals yang hidup diam-diam di Bumi selama ribuan tahun.",
        duration: "2h 36m",
        director: "Chloé Zhao",
        type: "movie",
        trailerId: "x_me3xsvDgk"
    },
    {
        id: 34,
        title: "The Suicide Squad",
        year: 2021,
        rating: 7.2,
        genre: ["action", "adventure", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/kb4s0ML0iVZlG6wAKbbs9NAm6X.jpg",
        description: "Para penjahat super di penjara bergabung dengan tugas rahasia pemerintah.",
        duration: "2h 12m",
        director: "James Gunn",
        type: "movie",
        trailerId: "eg5ciqQzmK0"
    },
    {
        id: 35,
        title: "A Quiet Place Part II",
        year: 2021,
        rating: 7.3,
        genre: ["drama", "horror", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/4q2hz2m8hubgvijz8Ez0T2Os2Yv.jpg",
        description: "Keluarga Abbott harus menghadapi teror dunia luar saat mereka berjuang untuk bertahan dalam keheningan.",
        duration: "1h 37m",
        director: "John Krasinski",
        type: "movie",
        trailerId: "BpdDN9d9Jio"
    },
    {
        id: 36,
        title: "Godzilla vs. Kong",
        year: 2021,
        rating: 6.3,
        genre: ["action", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/inJjDhCjfhh3RtrJWBmmDqeuSYC.jpg",
        description: "Dua titan paling kuat di Bumi saling berhadapan dalam pertempuran epik.",
        duration: "1h 53m",
        director: "Adam Wingard",
        type: "movie",
        trailerId: "odM92ap8_c0"
    },
    {
        id: 37,
        title: "Tenet",
        year: 2020,
        rating: 7.3,
        genre: ["action", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/k68nPLbIST6NP96JmTxmZijEvCA.jpg",
        description: "Seorang agen yang dipersenjatai dengan satu kata - Tenet - berusaha mencegah Perang Dunia III.",
        duration: "2h 30m",
        director: "Christopher Nolan",
        type: "movie",
        trailerId: "LdOM0x0XDMo"
    },
    {
        id: 38,
        title: "Wonder Woman 1984",
        year: 2020,
        rating: 5.4,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg",
        description: "Diana Prince menghadapi dua musuh baru yang kuat: Max Lord dan Cheetah.",
        duration: "2h 31m",
        director: "Patty Jenkins",
        type: "movie",
        trailerId: "sfM7_JLk-84"
    },
    {
        id: 39,
        title: "Soul",
        year: 2020,
        rating: 8.0,
        genre: ["animation", "comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/hm58Jw4Lw8OIeECIq5qyPYhAeRJ.jpg",
        description: "Setelah terpisah dari tubuhnya, jiwa seorang guru musik yang bercita-cita tinggi.",
        duration: "1h 40m",
        director: "Pete Docter",
        type: "movie",
        trailerId: "Gs--3cZ2F6Y"
    },
    {
        id: 40,
        title: "1917",
        year: 2019,
        rating: 8.2,
        genre: ["drama", "war"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/iZf0KyrE25z1sage4SYFLCCrMi9.jpg",
        description: "Dua prajurit muda Inggris selama Perang Dunia I diberikan misi yang mustahil.",
        duration: "1h 59m",
        director: "Sam Mendes",
        type: "movie",
        trailerId: "YqNYrYUiMfg"
    },
    {
        id: 41,
        title: "Parasite",
        year: 2019,
        rating: 8.6,
        genre: ["drama", "thriller", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
        description: "Keluarga miskin yang secara bertahap menyusup ke rumah tangga keluarga kaya.",
        duration: "2h 12m",
        director: "Bong Joon Ho",
        type: "movie",
        trailerId: "5xH0HfJHsaY"
    },
    {
        id: 42,
        title: "Interstellar",
        year: 2014,
        rating: 8.6,
        genre: ["adventure", "drama", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "Tim penjelajah melakukan perjalanan melalui lubang cacing di ruang angkasa.",
        duration: "2h 49m",
        director: "Christopher Nolan",
        type: "movie",
        trailerId: "zSWdZVtXT7E"
    },
    {
        id: 43,
        title: "The Wolf of Wall Street",
        year: 2013,
        rating: 8.2,
        genre: ["biography", "comedy", "crime"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg",
        description: "Berdasarkan kisah nyata Jordan Belfort, dari kekayaannya yang naik sebagai pialang saham.",
        duration: "3h 0m",
        director: "Martin Scorsese",
        type: "movie",
        trailerId: "iszwuX1AK6A"
    },
    {
        id: 44,
        title: "The Avengers",
        year: 2012,
        rating: 8.0,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
        description: "Pahlawan Bumi yang paling kuat harus bersatu dan belajar bertarung sebagai tim.",
        duration: "2h 23m",
        director: "Joss Whedon",
        type: "movie",
        trailerId: "eOrNdBpGMv8"
    },
    {
        id: 45,
        title: "The Social Network",
        year: 2010,
        rating: 7.8,
        genre: ["biography", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/n0ybibhJtQ5icDqTp8eRytcIHJx.jpg",
        description: "Ketika Mark Zuckerberg merilis Harvard Connection, dia segera terjerat dalam kasus hukum.",
        duration: "2h 0m",
        director: "David Fincher",
        type: "movie",
        trailerId: "lB95KLmpLR4"
    },
    {
        id: 46,
        title: "The Departed",
        year: 2006,
        rating: 8.5,
        genre: ["crime", "drama", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/nT97ifVT2J1yMQmeq20Qblg61T.jpg",
        description: "Seorang polisi undercover dan mata-mata di polisi mencoba untuk mengidentifikasi satu sama lain.",
        duration: "2h 31m",
        director: "Martin Scorsese",
        type: "movie",
        trailerId: "iojhqm0JTW4"
    },
    {
        id: 47,
        title: "Gladiator",
        year: 2000,
        rating: 8.5,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
        description: "Seorang jenderal Romawi yang dijual menjadi perbudakan, bangkit sebagai gladiator.",
        duration: "2h 35m",
        director: "Ridley Scott",
        type: "movie",
        trailerId: "owK1qxDselE"
    },
    {
        id: 48,
        title: "The Lion King",
        year: 1994,
        rating: 8.5,
        genre: ["animation", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
        description: "Simba yang masih kecil dan naif, harus tumbuh dewasa untuk mengambil alih takhta.",
        duration: "1h 28m",
        director: "Roger Allers, Rob Minkoff",
        type: "movie",
        trailerId: "4sj1MT05lAA"
    },
    {
        id: 49,
        title: "Forrest Gump",
        year: 1994,
        rating: 8.8,
        genre: ["drama", "romance"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
        description: "Presidensial dari Alabama, Forrest Gump, tidak membiarkan siapa pun menghentikannya.",
        duration: "2h 22m",
        director: "Robert Zemeckis",
        type: "movie",
        trailerId: "bLvqoHBptjg"
    },
    {
        id: 50,
        title: "Schindler's List",
        year: 1993,
        rating: 9.0,
        genre: ["biography", "drama", "history"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
        description: "Di Polandia yang diduduki Jerman selama Perang Dunia II, Oskar Schindler.",
        duration: "3h 15m",
        director: "Steven Spielberg",
        type: "movie",
        trailerId: "m1f6EOFFN08"
    },
    // FILM BARU 2023-2024 (50 film)
    {
        id: 51,
        title: "The Creator",
        year: 2023,
        rating: 7.1,
        genre: ["sci-fi", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/vBZ0qvaRxqEhZwl6LWmruJqWE8Z.jpg",
        description: "Di masa perang antara manusia dan kecerdasan buatan, seorang mantan agen special forces yang berduka atas disappearance istrinya direkrut untuk memburu dan membunuh Sang Pencipta.",
        duration: "2h 13m",
        director: "Gareth Edwards",
        type: "movie",
        trailerId: "ex3C1-5D3hQ"
    },
    {
        id: 52,
        title: "Killers of the Flower Moon",
        year: 2023,
        rating: 7.8,
        genre: ["drama", "crime"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/dB6Krk806zeqd0YNp2ngQ9zXteH.jpg",
        description: "Ketika minyak ditemukan di Oklahoma pada 1920-an, Osage Nation terbunuh satu per satu saat kekayaan mereka menarik perhatian yang tidak diinginkan.",
        duration: "3h 26m",
        director: "Martin Scorsese",
        type: "movie",
        trailerId: "EP34Yoxs3FQ"
    },
    {
        id: 53,
        title: "Poor Things",
        year: 2023,
        rating: 7.8,
        genre: ["comedy", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg",
        description: "Penceritaan fantastis tentang Bella Baxter yang dihidupkan kembali oleh ilmuwan brilian Dr. Godwin Baxter.",
        duration: "2h 21m",
        director: "Yorgos Lanthimos",
        type: "movie",
        trailerId: "RlbR5N6veqw"
    },
    {
        id: 54,
        title: "The Holdovers",
        year: 2023,
        rating: 7.9,
        genre: ["comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/VHSzNBTwxV8vh7wylo7O9CLdac.jpg",
        description: "Seorang guru yang tidak populer di sebuah sekolah persiapan New England dipaksa untuk tetap berada di kampus selama liburan musim dingin.",
        duration: "2h 13m",
        director: "Alexander Payne",
        type: "movie",
        trailerId: "bqfoE1aAfck"
    },
    {
        id: 55,
        title: "Anatomy of a Fall",
        year: 2023,
        rating: 7.8,
        genre: ["drama", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/kQs6keheMwCxJxrzV83VUwFtHkB.jpg",
        description: "Seorang wanita dicurigai atas kematian suaminya. Satu-satunya saksi adalah putra mereka yang buta.",
        duration: "2h 32m",
        director: "Justine Triet",
        type: "movie",
        trailerId: "N7P7Q2V7So4"
    },
    {
        id: 56,
        title: "Past Lives",
        year: 2023,
        rating: 8.0,
        genre: ["drama", "romance"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg",
        description: "Nora dan Hae Sung, dua teman masa kecil yang sangat dekat, berpisah setelah keluarga Nora berimigrasi dari Korea Selatan.",
        duration: "1h 46m",
        director: "Celine Song",
        type: "movie",
        trailerId: "kA244xewjcI"
    },
    {
        id: 57,
        title: "All of Us Strangers",
        year: 2023,
        rating: 7.7,
        genre: ["drama", "romance"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/aviJMFZSnnCAsCVyJGaPNx4Ef3i.jpg",
        description: "Seorang penulis film mengunjungi rumah masa kecilnya dan bertemu dengan orang tuanya yang telah meninggal 30 tahun sebelumnya.",
        duration: "1h 45m",
        director: "Andrew Haigh",
        type: "movie",
        trailerId: "1e65lVh2rW4"
    },
    {
        id: 58,
        title: "The Zone of Interest",
        year: 2023,
        rating: 7.8,
        genre: ["drama", "history"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/hUu9zyZmDd8VZegKi1iK1Vk0RYS.jpg",
        description: "Komandan Auschwitz Rudolf Höss dan istrinya Hedwig berusaha membangun kehidupan impian mereka untuk keluarga mereka di sebelah kamp.",
        duration: "1h 45m",
        director: "Jonathan Glazer",
        type: "movie",
        trailerId: "z4_t0mSnC2M"
    },
    {
        id: 59,
        title: "American Fiction",
        year: 2023,
        rating: 7.7,
        genre: ["comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/57MFWGHarg9jid7yfDTka4RmcMU.jpg",
        description: "Seorang novelis yang frustrasi karena karyanya tidak dihargai menulis buku yang mengeksploitasi stereotip kulit hitam, yang menjadi sukses tak terduga.",
        duration: "1h 57m",
        director: "Cord Jefferson",
        type: "movie",
        trailerId: "tIn634UutMY"
    },
    {
        id: 60,
        title: "The Iron Claw",
        year: 2023,
        rating: 7.8,
        genre: ["drama", "sport"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/lsdismtCDga4vsKnmliz0h7CaZT.jpg",
        description: "Kisah nyata tentang keluarga Von Erich yang mendominasi gulat profesional dari awal 1960-an dan seterusnya.",
        duration: "2h 10m",
        director: "Sean Durkin",
        type: "movie",
        trailerId: "32RA8BJ0u2o"
    },
    {
        id: 61,
        title: "Ferrari",
        year: 2023,
        rating: 6.8,
        genre: ["drama", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/LyCOcGqOTyTmaXu2TK8LfGveIb.jpg",
        description: "Pada musim panas 1957, kekayaan dan masa depan Enzo Ferrari dan istrinya berada di ujung tanduk.",
        duration: "2h 10m",
        director: "Michael Mann",
        type: "movie",
        trailerId: "8R1o7W9kE78"
    },
    {
        id: 62,
        title: "The Color Purple",
        year: 2023,
        rating: 7.2,
        genre: ["drama", "musical"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/h5bqIxM8GO4TewJ0u6Rzkg58ssJ.jpg",
        description: "Sebuah adaptasi musikal dari kisah klasik tentang kehidupan Celie Harris-Johnson yang penuh perjuangan dan penemuan diri.",
        duration: "2h 20m",
        director: "Blitz Bazawule",
        type: "movie",
        trailerId: "Z7SiFLgoFWM"
    },
    {
        id: 63,
        title: "Anyone But You",
        year: 2023,
        rating: 6.7,
        genre: ["comedy", "romance"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5qHoazZiaLe7oFBok7XlUhg96f2.jpg",
        description: "Setelah kencan pertama yang panas, Bea dan Ben mengalami pertemuan ulang yang dingin sampai mereka menemukan diri mereka tak terduga terdampar bersama di sebuah pernikahan di Australia.",
        duration: "1h 43m",
        director: "Will Gluck",
        type: "movie",
        trailerId: "P0PC1pYH06s"
    },
    {
        id: 64,
        title: "Wonka",
        year: 2023,
        rating: 7.2,
        genre: ["comedy", "family"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/qhb1qOilapbapxWQn9jtRCMwXJF.jpg",
        description: "Dengan impian terbaik untuk membuka toko cokelat di kota yang terkenal dengan cokelatnya, Willy Wonka menemukan bahwa industri ini dipenuhi oleh sekelompok penjahat rakus.",
        duration: "1h 56m",
        director: "Paul King",
        type: "movie",
        trailerId: "otNh9bTjXWg"
    },
    {
        id: 65,
        title: "The Beekeeper",
        year: 2024,
        rating: 6.8,
        genre: ["action", "thriller"],
        poster: "https://m.media-amazon.com/images/M/MV5BNzg3YjVmZGYtOTc5MC00MDdiLTllOTYtZWQ0ODQ1MmMyNTExXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        description: "One man's brutal campaign for vengeance takes on national stakes after he is revealed to be a former operative of a powerful and clandestine organization known as Beekeepers.",
        duration: "1h 45m",
        director: "David Ayer",
        type: "movie",
        trailerId: "m9EX0f6V11Y"
    },
    {
        id: 66,
        title: "Mean Girls",
        year: 2024,
        rating: 6.3,
        genre: ["comedy", "musical"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/2ZkuQXvVhh45uSvkBej4S7Ix1NJ.jpg",
        description: "New student Cady Heron gets welcomed into the top of the social food chain by the elite group of popular girls called 'The Plastics'.",
        duration: "1h 52m",
        director: "Samantha Jayne, Arturo Perez Jr.",
        type: "movie",
        trailerId: "o4GtPBd4T00"
    },
    {
        id: 67,
        title: "The Book of Clarence",
        year: 2024,
        rating: 6.2,
        genre: ["comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/haFB89tlAcex3WHuy3trtp1yhwt.jpg",
        description: "A man struggling to find a better life endeavors to become a Messiah in 33 A.D. Jerusalem.",
        duration: "2h 16m",
        director: "Jeymes Samuel",
        type: "movie",
        trailerId: "P3mO_hk9c-8"
    },
    {
        id: 68,
        title: "The Underdoggs",
        year: 2024,
        rating: 5.8,
        genre: ["comedy", "sport"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/haFB89tlAcex3WHuy3trtp1yhwt.jpg",
        description: "A former pro footballer is sentenced to community service coaching an unruly youth football team.",
        duration: "1h 40m",
        director: "Charles Stone III",
        type: "movie",
        trailerId: "cK6gKQdW3Gs"
    },
    {
        id: 69,
        title: "I.S.S.",
        year: 2024,
        rating: 5.7,
        genre: ["thriller", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/blPAS2HZcOGLTREbUeNIWmz0B6f.jpg",
        description: "Tensions flare in the near future aboard the International Space Station as a conflict breaks out on Earth.",
        duration: "1h 35m",
        director: "Gabriela Cowperthwaite",
        type: "movie",
        trailerId: "KpLcqLU0x0E"
    },
    {
        id: 70,
        title: "The Kitchen",
        year: 2024,
        rating: 6.1,
        genre: ["drama", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/tV0hK1BiqYrYlehChv4WJXIWgmZ.jpg",
        description: "In a dystopian future London, the gap between rich and poor has been stretched to its limits.",
        duration: "1h 47m",
        director: "Daniel Kaluuya, Kibwe Tavares",
        type: "movie",
        trailerId: "Z6WRT6lYF2k"
    },
    {
        id: 71,
        title: "Night Swim",
        year: 2024,
        rating: 5.3,
        genre: ["horror", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/gSkfBGdxdialBMM7P02V4hcI6Ij.jpg",
        description: "A former baseball player forced into early retirement moves his family into a new home.",
        duration: "1h 38m",
        director: "Bryce McGuire",
        type: "movie",
        trailerId: "OcK8M7x9yY0"
    },
    {
        id: 72,
        title: "The Book of Solutions",
        year: 2023,
        rating: 6.9,
        genre: ["comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/te2DSyhBfr61XUnp5fE0A2qbgzK.jpg",
        description: "A filmmaker struggling with his latest project escapes to the countryside to finish his film.",
        duration: "1h 57m",
        director: "Michel Gondry",
        type: "movie",
        trailerId: "aBcDeFgHiJk"
    },
    {
        id: 73,
        title: "The Last Voyage of the Demeter",
        year: 2023,
        rating: 6.1,
        genre: ["horror", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/nrtbv6Cew7qC7k9GsYSf5uSmuKh.jpg",
        description: "Based on a single chapter from Bram Stoker's Dracula, the crew of the merchant ship Demeter attempts to survive the ocean voyage from Carpathia to London.",
        duration: "1h 58m",
        director: "André Øvredal",
        type: "movie",
        trailerId: "bC2Z1Y3Q4w5"
    },
    {
        id: 74,
        title: "Blue Beetle",
        year: 2023,
        rating: 6.1,
        genre: ["action", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/mXLOHHc1Zeuwsl4xYKjKh2280oL.jpg",
        description: "An alien scarab chooses Jaime Reyes to be its symbiotic host, bestowing the recent college graduate with a suit of armor that's capable of extraordinary powers.",
        duration: "2h 7m",
        director: "Angel Manuel Soto",
        type: "movie",
        trailerId: "vS3V2Gsg5Qw"
    },
    {
        id: 75,
        title: "Strays",
        year: 2023,
        rating: 6.4,
        genre: ["comedy", "animation"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/n1hqbSCtyBAxaXEl1Dj3ipXJAJG.jpg",
        description: "When a naive dog is abandoned by his owner, he joins a pack of strays to get revenge.",
        duration: "1h 33m",
        director: "Josh Greenbaum",
        type: "movie",
        trailerId: "c2D3Q4w5E6f"
    },
    {
        id: 76,
        title: "Bottoms",
        year: 2023,
        rating: 7.1,
        genre: ["comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/jeyTQrNEpyE1LZIgVlswYh3sc34.jpg",
        description: "Two unpopular queer girls start a fight club to have sex before graduation.",
        duration: "1h 32m",
        director: "Emma Seligman",
        type: "movie",
        trailerId: "d7E8f9g0h1i"
    },
    {
        id: 77,
        title: "The Royal Hotel",
        year: 2023,
        rating: 6.3,
        genre: ["thriller", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/oJwb2PV1LGxDp6Q3lynrjADxOIv.jpg",
        description: "Two backpackers take a job at a remote Australian pub and find themselves in a terrifying situation.",
        duration: "1h 31m",
        director: "Kitty Green",
        type: "movie",
        trailerId: "e2F3g4h5j6k"
    },
    {
        id: 78,
        title: "Fingernails",
        year: 2023,
        rating: 6.2,
        genre: ["romance", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/q04g3un61aeBoheQEso7enM28AF.jpg",
        description: "In a world where a test can confirm true love, a woman tries to save her relationship.",
        duration: "1h 43m",
        director: "Christos Nikou",
        type: "movie",
        trailerId: "f4G5h6j7k8l"
    },
    {
        id: 79,
        title: "The Killer",
        year: 2023,
        rating: 6.8,
        genre: ["thriller", "crime"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/e7Jvsry47JJQruuezjU2X1Z6J77.jpg",
        description: "After a fateful near-miss, an assassin battles his employers and himself on an international manhunt.",
        duration: "1h 58m",
        director: "David Fincher",
        type: "movie",
        trailerId: "g5H6I7J8K9L"
    },
    {
        id: 80,
        title: "Next Goal Wins",
        year: 2023,
        rating: 6.2,
        genre: ["comedy", "sport"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/xTQCL1zGugIck8MgvJ2lXSrxENR.jpg",
        description: "The story of the American Samoa soccer team, infamous for their brutal 31-0 FIFA loss in 2001.",
        duration: "1h 44m",
        director: "Taika Waititi",
        type: "movie",
        trailerId: "h1I2J3K4L5M"
    },
    {
        id: 81,
        title: "Saltburn",
        year: 2023,
        rating: 7.1,
        genre: ["drama", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/zGTfMwG112BC66mpaveVxoWPOaB.jpg",
        description: "A student at Oxford University finds himself drawn into the world of a charming and aristocratic classmate.",
        duration: "2h 11m",
        director: "Emerald Fennell",
        type: "movie",
        trailerId: "n6O7P8Q9R0S"
    },
    {
        id: 82,
        title: "Maestro",
        year: 2023,
        rating: 6.9,
        genre: ["drama", "biography"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/kxj7rMco6RNYsVcNwuGAIlfWu64.jpg",
        description: "This love story chronicles the lifelong relationship of conductor-composer Leonard Bernstein and actress Felicia Montealegre Cohn Bernstein.",
        duration: "2h 9m",
        director: "Bradley Cooper",
        type: "movie",
        trailerId: "t1U2V3W4X5Y"
    },
    {
        id: 83,
        title: "Napoleon",
        year: 2023,
        rating: 6.4,
        genre: ["drama", "history"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/ytFOXyghxLzAM4KZyazDdEkM66q.jpg",
        description: "An epic that details the checkered rise and fall of French Emperor Napoleon Bonaparte.",
        duration: "2h 38m",
        director: "Ridley Scott",
        type: "movie",
        trailerId: "z6A7B8C9D0E"
    },
    {
        id: 84,
        title: "Wish",
        year: 2023,
        rating: 6.7,
        genre: ["animation", "family"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/m9ckCVKU9vW3Dxc8hbodx7mjJbe.jpg",
        description: "A young girl named Asha wishes on a star and gets a more direct answer than she bargained for.",
        duration: "1h 35m",
        director: "Chris Buck, Fawn Veerasunthorn",
        type: "movie",
        trailerId: "f7G8H9I0J1K"
    },
    {
        id: 85,
        title: "The Boy and the Heron",
        year: 2023,
        rating: 7.6,
        genre: ["animation", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/f4oZTcfGrVTXKTWg157AwikXqmP.jpg",
        description: "After losing his mother during the war, young Mahito moves to his family's estate in the countryside.",
        duration: "2h 4m",
        director: "Hayao Miyazaki",
        type: "movie",
        trailerId: "l2M3N4O5P6Q"
    },
    {
        id: 86,

        title: "The Marvels",
        year: 2023,
        rating: 6.1,
        genre: ["action", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/h8I9J0K1L2M3N4O5P6Q7R8S9T0U1.jpg",
        description: "Carol Danvers, Kamala Khan, and Monica Rambeau must work together to save the universe.",
        duration: "1h 45m",
        director: "Nia DaCosta",
        type: "movie",
        trailerId: "wS_qbDztgVY"
    },
    {
        id: 87,
        title: "The Hunger Games: The Ballad of Songbirds & Snakes",
        year: 2023,
        rating: 7.2,
        genre: ["action", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/j0K1L2M3N4O5P6Q7R8S9T0U1V2W3.jpg",
        description: "Coriolanus Snow mentors and develops feelings for the female District 12 tribute during the 10th Hunger Games.",
        duration: "2h 37m",
        director: "Francis Lawrence",
        type: "movie",
        trailerId: "x3Y4Z5A6B7C"
    },
    {
        id: 88,
        title: "Five Nights at Freddy's",
        year: 2023,
        rating: 5.6,
        genre: ["horror", "mystery"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/k1L2M3N4O5P6Q7R8S9T0U1V2W3X4.jpg",
        description: "A troubled security guard begins working at Freddy Fazbear's Pizza.",
        duration: "1h 50m",
        director: "Emma Tammi",
        type: "movie",
        trailerId: "y4Z5A6B7C8D"
    },
    {
        id: 89,
        title: "Talk to Me",
        year: 2023,
        rating: 7.1,
        genre: ["horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/l2M3N4O5P6Q7R8S9T0U1V2W3X4Y5.jpg",
        description: "When a group of friends discover how to conjure spirits using an embalmed hand, they become hooked on the new thrill.",
        duration: "1h 35m",
        director: "Danny and Michael Philippou",
        type: "movie",
        trailerId: "z5A6B7C8D9E"
    },
    {
        id: 90,
        title: "No Hard Feelings",
        year: 2023,
        rating: 6.7,
        genre: ["comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/m3N4O5P6Q7R8S9T0U1V2W3X4Y5Z6.jpg",
        description: "On the brink of losing her home, a woman agrees to date a wealthy couple's introverted and awkward 19-year-old son.",
        duration: "1h 43m",
        director: "Gene Stupnitsky",
        type: "movie",
        trailerId: "a6B7C8D9E0F"
    },
    {
        id: 91,
        title: "The Little Mermaid",
        year: 2023,
        rating: 7.2,
        genre: ["family", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/n4O5P6Q7R8S9T0U1V2W3X4Y5Z6A7.jpg",
        description: "A young mermaid makes a deal with a sea witch to trade her beautiful voice for human legs so she can discover the world above water.",
        duration: "2h 15m",
        director: "Rob Marshall",
        type: "movie",
        trailerId: "b7C8D9E0F1G"
    },
    {
        id: 92,
        title: "Elemental",
        year: 2023,
        rating: 7.0,
        genre: ["animation", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/o5P6Q7R8S9T0U1V2W3X4Y5Z6A7B8.jpg",
        description: "In a city where fire, water, land, and air residents live together, a fiery young woman and a go-with-the-flow guy discover something elemental.",
        duration: "1h 42m",
        director: "Peter Sohn",
        type: "movie",
        trailerId: "c8D9E0F1G2H"
    },
    {
        id: 93,
        title: "Cocaine Bear",
        year: 2023,
        rating: 6.1,
        genre: ["comedy", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/p6Q7R8S9T0U1V2W3X4Y5Z6A7B8C9.jpg",
        description: "An oddball group of cops, criminals, tourists, and teens converge on a Georgia forest where a huge black bear goes on a murderous rampage.",
        duration: "1h 35m",
        director: "Elizabeth Banks",
        type: "movie",
        trailerId: "d9E0F1G2H3I"
    },
    {
        id: 94,
        title: "M3GAN",
        year: 2023,
        rating: 6.4,
        genre: ["horror", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/q7R8S9T0U1V2W3X4Y5Z6A7B8C9D0.jpg",
        description: "A robotics engineer at a toy company builds a life-like doll that begins to take on a life of its own.",
        duration: "1h 42m",
        director: "Gerard Johnstone",
        type: "movie",
        trailerId: "e0F1G2H3I4J"
    },
    {
        id: 95,
        title: "Scream VI",
        year: 2023,
        rating: 6.5,
        genre: ["horror", "mystery"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/r8S9T0U1V2W3X4Y5Z6A7B8C9D0E1.jpg",
        description: "The survivors of the Ghostface killings leave Woodsboro behind and start a fresh chapter in New York City.",
        duration: "2h 2m",
        director: "Matt Bettinelli-Olpin, Tyler Gillett",
        type: "movie",
        trailerId: "f1G2H3I4J5K"
    },
    {
        id: 96,
        title: "65",
        year: 2023,
        rating: 5.4,
        genre: ["sci-fi", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/s9T0U1V2W3X4Y5Z6A7B8C9D0E1F2.jpg",
        description: "An astronaut crash lands on a mysterious planet only to discover he's not alone.",
        duration: "1h 33m",
        director: "Scott Beck, Bryan Woods",
        type: "movie",
        trailerId: "g2H3I4J5K6L"
    },
    {
        id: 97,
        title: "Shazam! Fury of the Gods",
        year: 2023,
        rating: 6.1,
        genre: ["action", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/t0U1V2W3X4Y5Z6A7B8C9D0E1F2G3.jpg",
        description: "The Shazam family are back but this time they're facing the daughters of Atlas.",
        duration: "2h 10m",
        director: "David F. Sandberg",
        type: "movie",
        trailerId: "h3I4J5K6L7M"
    },
    {
        id: 98,
        title: "Ant-Man and the Wasp: Quantumania",
        year: 2023,
        rating: 6.1,
        genre: ["action", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/u1V2W3X4Y5Z6A7B8C9D0E1F2G3H4.jpg",
        description: "Scott Lang and Hope van Dyne are dragged into the Quantum Realm, where they encounter strange new creatures.",
        duration: "2h 5m",
        director: "Peyton Reed",
        type: "movie",
        trailerId: "i4J5K6L7M8N"
    },
    {
        id: 99,
        title: "Magic Mike's Last Dance",
        year: 2023,
        rating: 5.6,
        genre: ["drama", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/v2W3X4Y5Z6A7B8C9D0E1F2G3H4I5.jpg",
        description: "Mike Lane takes to the stage again after a lengthy hiatus, following a business deal that went bust.",
        duration: "1h 52m",
        director: "Steven Soderbergh",
        type: "movie",
        trailerId: "j5K6L7M8N9O"
    },
    {
        id: 100,
        title: "Knock at the Cabin",
        year: 2023,
        rating: 6.1,
        genre: ["horror", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/w3X4Y5Z6A7B8C9D0E1F2G3H4I5J6.jpg",
        description: "While vacationing, a girl and her parents are taken hostage by armed strangers who demand they make a choice to avert the apocalypse.",
        duration: "1h 40m",
        director: "M. Night Shyamalan",
        type: "movie",
        trailerId: "k6L7M8N9O0P"
    },

    // FILM 2025 (5 film)
    {
        id: 301,
        title: "Avatar 3",
        year: 2025,
        rating: 9.1,
        genre: ["sci-fi", "action", "adventure"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
        description: "Kelanjutan petualangan keluarga Sully di Pandora dengan ancaman baru yang lebih berbahaya.",
        duration: "3h 10m",
        director: "James Cameron",
        type: "movie",
        trailerId: "d9MyW72ELq0"
    },
    {
        id: 302,
        title: "Avengers: The Kang Dynasty",
        year: 2025,
        rating: 9.0,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        description: "Avengers baru harus bersatu untuk melawan Kang the Conqueror yang mengancam seluruh multiverse.",
        duration: "2h 45m",
        director: "Destin Daniel Cretton",
        type: "movie",
        trailerId: "TcMBFSGVi1c"
    },
    {
        id: 303,
        title: "Superman: Legacy",
        year: 2025,
        rating: 8.8,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/74xTEgt7R36Fpooo50r9T25onhq.jpg",
        description: "Kisah baru Superman dalam DC Universe yang dibangun ulang, fokus pada warisan dan nilai-nilai heroik.",
        duration: "2h 30m",
        director: "James Gunn",
        type: "movie",
        trailerId: "mqqft2x_Aa4"
    },
    {
        id: 304,
        title: "Mission: Impossible - Dead Reckoning Part Two",
        year: 2025,
        rating: 8.9,
        genre: ["action", "adventure", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
        description: "Kelanjutan misi Ethan Hunt yang harus menyelesaikan ancaman mematikan yang mengintai umat manusia.",
        duration: "2h 50m",
        director: "Christopher McQuarrie",
        type: "movie",
        trailerId: "avz06pdqSMI"
    },
    {
        id: 305,
        title: "Fantastic Four",
        year: 2025,
        rating: 8.7,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
        description: "Tim Fantastic Four yang ikonik bergabung dengan MCU dengan ancaman baru dari Galactus.",
        duration: "2h 25m",
        director: "Matt Shakman",
        type: "movie",
        trailerId: "JfVOs4VSpmA"
    }
];

// Data serial TV dengan trailer
const tvSeries = [
    {
        id: 101,
        title: "Stranger Things",
        year: 2016,
        rating: 8.7,
        genre: ["drama", "sci-fi", "horror"],
        poster: "https://m.media-amazon.com/images/M/MV5BMDZkYmVhNjMtNWU4MC00MDQxLWE3MjYtZGMzZWI1ZjhlOWJmXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg",
        seasons: 4,
        type: "tv",
        trailerId: "b9EkMc79ZSU"
    },
    {
        id: 102,
        title: "The Last of Us",
        year: 2023,
        rating: 8.8,
        genre: ["drama", "sci-fi", "horror"],
        poster: "https://m.media-amazon.com/images/M/MV5BZGUzYTI3M2EtZmM0Yy00NGUyLWI4ODEtN2Q3ZGJlYzhhZjU3XkEyXkFqcGdeQXVyNTM0OTY1OQ@@._V1_FMjpg_UX1000_.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "uLtkt8BonwM"
    },
    {
        id: 103,
        title: "Wednesday",
        year: 2022,
        rating: 8.0,
        genre: ["comedy", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/36xXlhEpQqVVPuiZhfoQuaY4OlA.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "Q73UhUTs6y0"
    },
    {
        id: 104,
        title: "Breaking Bad",
        year: 2008,
        rating: 9.5,
        genre: ["crime", "drama"],
        poster: "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDQ1LWFjMjMtNjA5ZDdiYjdiODU5XkEyXkFqcGdeQXVyMTMzNDExODE5._V1_FMjpg_UX1000_.jpg",
        seasons: 5,
        type: "tv",
        trailerId: "HhesaQXLuRY"
    },
    {
        id: 105,
        title: "Game of Thrones",
        year: 2011,
        rating: 9.2,
        genre: ["drama", "fantasy"],
        poster: "https://m.media-amazon.com/images/M/MV5BYTRiNDQwYzAtMzVlZS00NTI5LWJjYjUtMzkwNTUzMWMxZTllXkEyXkFqcGdeQXVyNDIzMzcwNjc@._V1_FMjpg_UX1000_.jpg",
        seasons: 8,
        type: "tv",
        trailerId: "gcTkNV5Vg1E"
    },
    {
        id: 106,
        title: "The Witcher",
        year: 2019,
        rating: 8.0,
        genre: ["fantasy", "action"],
        poster: "https://m.media-amazon.com/images/M/MV5BN2FiOWU4YzYtMzZiOS00MzcyLTlkOGEtOTgwZmEwMzAxMzA3XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "ndl1W4ltcmg"
    },
    {
        id: 107,
        title: "The Mandalorian",
        year: 2019,
        rating: 8.7,
        genre: ["sci-fi", "action", "adventure"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "aOC8E8z_ifw"
    },
    {
        id: 108,
        title: "The Crown",
        year: 2016,
        rating: 8.6,
        genre: ["drama", "history"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/1DDE0Z2Y805rqfkEjPbZsMLyPwa.jpg",
        seasons: 5,
        type: "tv",
        trailerId: "JWtnJjn6ng0"
    },
    {
        id: 109,
        title: "Friends",
        year: 1994,
        rating: 8.9,
        genre: ["comedy", "romance"],
        poster: "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
        seasons: 10,
        type: "tv",
        trailerId: "XnbGE5PAY6w"
    },
    {
        id: 110,
        title: "The Office",
        year: 2005,
        rating: 9.0,
        genre: ["comedy"],
        poster: "https://m.media-amazon.com/images/M/MV5BMDNkOTE4NDQtMTNmYi00MWE0LWE4ZTktYTc0NzhhNWIzNzJiXkEyXkFqcGdeQXVyMzQ2MDI5NjU@._V1_FMjpg_UX1000_.jpg",
        seasons: 9,
        type: "tv",
        trailerId: "LHOtME2DL4g"
    },
    {
        id: 111,
        title: "Loki",
        year: 2021,
        rating: 8.2,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/voHUmluYmKyleFkTu3lOXQG702u.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "nW948Va-l10"
    },
    {
        id: 112,
        title: "WandaVision",
        year: 2021,
        rating: 8.0,
        genre: ["drama", "fantasy", "mystery"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/glKDfE6btIRcVB5zrjspRIs4r52.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "sj9J2ecsSpo"
    },
    {
        id: 113,
        title: "The Falcon and the Winter Soldier",
        year: 2021,
        rating: 7.2,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/6kbAMLteGO8yyewYWF6SHXdDvg1.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "IWBsDaFWyTE"
    },
    {
        id: 114,
        title: "Hawkeye",
        year: 2021,
        rating: 7.5,
        genre: ["action", "adventure", "crime"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/1U4iDeK2e1WOPdGmAQ6zH5QpIdC.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "5VYb3B1ETlk"
    },
    {
        id: 115,
        title: "Moon Knight",
        year: 2022,
        rating: 7.3,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/x6FsYvt33846IQnDSFxla9j0RX8.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "x7Krla_UxRg"
    },
    {
        id: 116,
        title: "She-Hulk: Attorney at Law",
        year: 2022,
        rating: 5.2,
        genre: ["comedy", "action", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/hJfI6AGrmr4uSHRccfJuSsapvOb.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "u7JsKhI2An0"
    },
    {
        id: 117,
        title: "Ms. Marvel",
        year: 2022,
        rating: 6.2,
        genre: ["action", "adventure", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/cd6CRM4gM9UeZ0FfpxJYh0a2nVZ.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "m9EX0f6V11Y"
    },
    {
        id: 118,
        title: "The Boys",
        year: 2019,
        rating: 8.7,
        genre: ["action", "comedy", "crime"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/stTEy3GPljpKpc7O5ozBzlZl6L6.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "tcrNsIaQkb4"
    },
    {
        id: 119,
        title: "House of the Dragon",
        year: 2022,
        rating: 8.5,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/z2yahl2uefxDCl0nogcRBstwruJ.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "DotnJ7tTA34"
    },
    {
        id: 120,
        title: "The Sandman",
        year: 2022,
        rating: 7.7,
        genre: ["drama", "fantasy", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/q54qEgagGOYCq5D1903eBVMNkbo.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "83ClbRPRDXU"
    },
    {
        id: 121,
        title: "Wednesday",
        year: 2022,
        rating: 8.0,
        genre: ["comedy", "fantasy", "mystery"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/jeGtaMwGxPmQN5xM4ClnwPQcNQz.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "Q73UhUTs6y0"
    },
    {
        id: 122,
        title: "Obi-Wan Kenobi",
        year: 2022,
        rating: 7.1,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/qJRB789ceLryrLvOKrZqLKr2CGf.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "3Yh_6_zItPU"
    },
    {
        id: 123,
        title: "Andor",
        year: 2022,
        rating: 8.4,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/6uBlEXZCUHM15UNZqNig17VdX4.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "cKOegEuCcfw"
    },
    {
        id: 124,
        title: "The Book of Boba Fett",
        year: 2021,
        rating: 7.2,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/gNbdjDi1HAMTCK6K3ZtC4MDfRhW.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "rOJ1cw6IohQ"
    },
    {
        id: 125,
        title: "What If...?",
        year: 2021,
        rating: 7.4,
        genre: ["animation", "action", "adventure"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/lztzohR9vuyEMj0sTvbH0xIZSp6.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "x9D0uUKJ5KI"
    },
    {
        id: 126,
        title: "The Umbrella Academy",
        year: 2019,
        rating: 7.9,
        genre: ["action", "adventure", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/scZlQQYnDVlnpxFTxaIv2g0BWnL.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "5_oc4FhIuJI"
    },
    {
        id: 127,
        title: "Stranger Things",
        year: 2016,
        rating: 8.7,
        genre: ["drama", "fantasy", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        seasons: 4,
        type: "tv",
        trailerId: "b9EkMc79ZSU"
    },
    {
        id: 128,
        title: "The Witcher: Blood Origin",
        year: 2022,
        rating: 4.7,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/vpfJK6ieK3g4O1pmjJ6X7062DRb.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "U2u9N2+W6bM"
    },
    {
        id: 129,
        title: "Shadow and Bone",
        year: 2021,
        rating: 7.5,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/mgQh1ncl9kS2z6qKlZQ1WYUg4hZ.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "b1WHQTbJ7vE"
    },
    {
        id: 130,
        title: "The Wheel of Time",
        year: 2021,
        rating: 7.1,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/1I5SrdUQ27kH1c6JMzPkKQXv9EN.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "3Puc1d5f45w"
    },
    {
        id: 131,
        title: "Foundation",
        year: 2021,
        rating: 7.4,
        genre: ["drama", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5M2UpZ0h4a4wB4h8I0JIXH2HKsS.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "X4QYV5egw-c"
    },
    {
        id: 132,
        title: "See",
        year: 2019,
        rating: 7.6,
        genre: ["action", "drama", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/6EI2w3m12yM2nHt2cNkOcWkMk6G.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "TC8z_2RjJlo"
    },
    {
        id: 133,
        title: "For All Mankind",
        year: 2019,
        rating: 8.0,
        genre: ["drama", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5X7R2H2l6QcZykM2a3H98g6t2iN.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "H8N2r1pFjQ4"
    },
    {
        id: 134,
        title: "The Morning Show",
        year: 2019,
        rating: 8.4,
        genre: ["drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/z8TGn0B8FdQZ7n6B0kfyiJ6Bb61.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "XWggv4R1RkI"
    },
    {
        id: 135,
        title: "Ted Lasso",
        year: 2020,
        rating: 8.8,
        genre: ["comedy", "drama", "sport"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5fhZdwP1DVJ0FyVH6vrFdHwpXIn.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "3u7EIiohs6U"
    },
    {
        id: 136,
        title: "The Bear",
        year: 2022,
        rating: 8.5,
        genre: ["comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/f16eDOQczZ1860Vnh9f6mF4tU1h.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "M-O5C6_n7BM"
    },
    {
        id: 137,
        title: "Only Murders in the Building",
        year: 2021,
        rating: 8.1,
        genre: ["comedy", "crime", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/9Q0K1cB8G0pZ0Z5p5Z5Z5Z5Z5Z5.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "qL0wCxV0TbM"
    },
    {
        id: 138,
        title: "Severance",
        year: 2022,
        rating: 8.7,
        genre: ["drama", "mystery", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "xEQP4V_D1DE"
    },
    {
        id: 139,
        title: "Succession",
        year: 2018,
        rating: 8.8,
        genre: ["drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/z0XiwdrCQ9yVIr4O0pxzaAYRxdW.jpg",
        seasons: 4,
        type: "tv",
        trailerId: "OzYxJV_rmE8"
    },
    {
        id: 140,
        title: "Better Call Saul",
        year: 2015,
        rating: 8.9,
        genre: ["crime", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg",
        seasons: 6,
        type: "tv",
        trailerId: "HN4oydykJFc"
    },
    {
        id: 141,
        title: "The Crown",
        year: 2016,
        rating: 8.6,
        genre: ["drama", "history"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/1DDE0Z2Y805rqfkEjPbZsMLyPwa.jpg",
        seasons: 5,
        type: "tv",
        trailerId: "JWtnJjn6ng0"
    },
    {
        id: 142,
        title: "The Mandalorian",
        year: 2019,
        rating: 8.7,
        genre: ["action", "adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "aOC8E8z_ifw"
    },
    {
        id: 143,
        title: "The Witcher",
        year: 2019,
        rating: 8.0,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "ndl1W4ltcmg"
    },
    {
        id: 144,
        title: "Money Heist",
        year: 2017,
        rating: 8.2,
        genre: ["action", "crime", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
        seasons: 5,
        type: "tv",
        trailerId: "_InqQJRqGW4"
    },
    {
        id: 145,
        title: "Squid Game",
        year: 2021,
        rating: 8.0,
        genre: ["action", "drama", "mystery"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "oqxAJKy0ii4"
    },

    // SERIES BARU 2023-2024 (30 series)
    {
        id: 146,
        title: "The Fall of the House of Usher",
        year: 2023,
        rating: 8.0,
        genre: ["drama", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5z7Q5J6K7L8M9N0O1P2Q3R4S5T6U.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "v7W8X9Y0Z1A"
    },
    {
        id: 147,
        title: "Beef",
        year: 2023,
        rating: 8.3,
        genre: ["comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/6K7L8M9N0O1P2Q3R4S5T6U7V8W9.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "w8X9Y0Z1A2B"
    },
    {
        id: 148,
        title: "Jury Duty",
        year: 2023,
        rating: 8.4,
        genre: ["comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/7L8M9N0O1P2Q3R4S5T6U7V8W9X0.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "x9Y0Z1A2B3C"
    },
    {
        id: 149,
        title: "Blue Eye Samurai",
        year: 2023,
        rating: 8.7,
        genre: ["action", "animation"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/8M9N0O1P2Q3R4S5T6U7V8W9X0Y1.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "y0Z1A2B3C4D"
    },
    {
        id: 150,
        title: "Scott Pilgrim Takes Off",
        year: 2023,
        rating: 8.3,
        genre: ["animation", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/9N0O1P2Q3R4S5T6U7V8W9X0Y1Z2.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "z1A2B3C4D5E"
    },
    {
        id: 151,
        title: "The Last of Us",
        year: 2023,
        rating: 8.8,
        genre: ["drama", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "uLtkt8BonwM"
    },
    {
        id: 152,
        title: "Succession Season 4",
        year: 2023,
        rating: 9.0,
        genre: ["drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/z0XiwdrCQ9yVIr4O0pxzaAYRxdW.jpg",
        seasons: 4,
        type: "tv",
        trailerId: "OzYxJV_rmE8"
    },
    {
        id: 153,
        title: "The Bear Season 2",
        year: 2023,
        rating: 8.8,
        genre: ["comedy", "drama"],
        poster: "https://resizing.flixster.com/rREytRiz9NhxyiT223wBQDs3Fsg=/206x305/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p24707272_b_v13_aa.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "M-O5C6_n7BM"
    },
    {
        id: 154,
        title: "Barry Season 4",
        year: 2023,
        rating: 8.7,
        genre: ["comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/h5I6J7K8L9M0N1O2P3Q4R5S6T7U.jpg",
        seasons: 4,
        type: "tv",
        trailerId: "a2B3C4D5E6F"
    },
    {
        id: 155,
        title: "The White Lotus Season 2",
        year: 2022,
        rating: 8.1,
        genre: ["drama", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/i6J7K8L9M0N1O2P3Q4R5S6T7U8V.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "b3C4D5E6F7G"
    },
    {
        id: 156,
        title: "Yellowjackets Season 2",
        year: 2023,
        rating: 8.1,
        genre: ["drama", "mystery"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/j7K8L9M0N1O2P3Q4R5S6T7U8V9W.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "c4D5E6F7G8H"
    },
    {
        id: 157,
        title: "The Crown Season 6",
        year: 2023,
        rating: 7.8,
        genre: ["drama", "history"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/k8L9M0N1O2P3Q4R5S6T7U8V9W0X.jpg",
        seasons: 6,
        type: "tv",
        trailerId: "d5E6F7G8H9I"
    },
    {
        id: 158,
        title: "Only Murders in the Building Season 3",
        year: 2023,
        rating: 8.1,
        genre: ["comedy", "mystery"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/l9M0N1O2P3Q4R5S6T7U8V9W0X1Y.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "e6F7G8H9I0J"
    },
    {
        id: 159,
        title: "The Mandalorian Season 3",
        year: 2023,
        rating: 8.2,
        genre: ["sci-fi", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/m0N1O2P3Q4R5S6T7U8V9W0X1Y2Z.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "f7G8H9I0J1K"
    },
    {
        id: 160,
        title: "Ted Lasso Season 3",
        year: 2023,
        rating: 8.4,
        genre: ["comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/n1O2P3Q4R5S6T7U8V9W0X1Y2Z3A.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "g8H9I0J1K2L"
    },
    {
        id: 161,
        title: "The Witcher Season 3",
        year: 2023,
        rating: 7.5,
        genre: ["fantasy", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/o2P3Q4R5S6T7U8V9W0X1Y2Z3A4B.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "h9I0J1K2L3M"
    },
    {
        id: 162,
        title: "You Season 4",
        year: 2023,
        rating: 7.6,
        genre: ["thriller", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/p3Q4R5S6T7U8V9W0X1Y2Z3A4B5C.jpg",
        seasons: 4,
        type: "tv",
        trailerId: "i0J1K2L3M4N"
    },
    {
        id: 163,
        title: "Stranger Things Season 4",
        year: 2022,
        rating: 8.7,
        genre: ["sci-fi", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        seasons: 4,
        type: "tv",
        trailerId: "b9EkMc79ZSU"
    },
    {
        id: 164,
        title: "The Boys Season 4",
        year: 2024,
        rating: 8.7,
        genre: ["action", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/stTEy3GPljpKpc7O5ozBzlZl6L6.jpg",
        seasons: 4,
        type: "tv",
        trailerId: "tcrNsIaQkb4"
    },
    {
        id: 165,
        title: "Wednesday Season 1",
        year: 2022,
        rating: 8.2,
        genre: ["comedy", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/jeGtaMwGxPmQN5xM4ClnwPQcNQz.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "Q73UhUTs6y0"
    },
    {
        id: 166,
        title: "House of the Dragon Season 1",
        year: 2022,
        rating: 8.5,
        genre: ["fantasy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/z2yahl2uefxDCl0nogcRBstwruJ.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "DotnJ7tTA34"
    },
    {
        id: 167,
        title: "The Sandman Season 1",
        year: 2022,
        rating: 7.7,
        genre: ["fantasy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/q54qEgagGOYCq5D1903eBVMNkbo.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "83ClbRPRDXU"
    },
    {
        id: 168,
        title: "Andor Season 1",
        year: 2022,
        rating: 8.4,
        genre: ["sci-fi", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/6uBlEXZCUHM15UNZqNig17VdX4.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "cKOegEuCcfw"
    },
    {
        id: 169,
        title: "Severance Season 1",
        year: 2022,
        rating: 8.7,
        genre: ["sci-fi", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "xEQP4V_D1DE"
    },
    {
        id: 170,
        title: "Peacemaker Season 1",
        year: 2022,
        rating: 8.3,
        genre: ["action", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/4Y0Z1A2B3C4D5E6F7G8H9I0J1K2.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "j1K2L3M4N5O"
    },
    {
        id: 171,
        title: "Moon Knight Season 1",
        year: 2022,
        rating: 7.3,
        genre: ["action", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/x6FsYvt33846IQnDSFxla9j0RX8.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "x7Krla_UxRg"
    },
    {
        id: 172,
        title: "Loki Season 2",
        year: 2023,
        rating: 8.2,
        genre: ["sci-fi", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/voHUmluYmKyleFkTu3lOXQG702u.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "nW948Va-l10"
    },
    {
        id: 173,
        title: "The Last of Us Season 1",
        year: 2023,
        rating: 8.8,
        genre: ["drama", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "uLtkt8BonwM"
    },
    {
        id: 174,
        title: "Squid Game Season 1",
        year: 2021,
        rating: 8.0,
        genre: ["thriller", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "oqxAJKy0ii4"
    },
    {
        id: 175,
        title: "Arcane Season 1",
        year: 2021,
        rating: 9.0,
        genre: ["animation", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg",
        seasons: 1,
        type: "tv",
        trailerId: "f5mF6G7H8I9"
    },

    // SERIES 2025 (3 series)
    {
        id: 401,
        title: "Stranger Things Season 5",
        year: 2025,
        rating: 9.2,
        genre: ["drama", "sci-fi", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        seasons: 5,
        type: "tv",
        trailerId: "b9EkMc79ZSU"
    },
    {
        id: 402,
        title: "The Last of Us Season 2",
        year: 2025,
        rating: 9.3,
        genre: ["drama", "sci-fi", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
        seasons: 2,
        type: "tv",
        trailerId: "uLtkt8BonwM"
    },
    {
        id: 403,
        title: "House of the Dragon Season 3",
        year: 2025,
        rating: 9.0,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/z2yahl2uefxDCl0nogcRBstwruJ.jpg",
        seasons: 3,
        type: "tv",
        trailerId: "DotnJ7tTA34"
    }
];

// Data anime dengan trailer
const animeSeries = [
    {
        id: 201,
        title: "Attack on Titan",
        year: 2013,
        rating: 9.0,
        genre: ["action", "drama", "fantasy"],
        poster: "https://m.media-amazon.com/images/M/MV5BMTY5ODk1NzUyMl5BMl5BanBnXkFtZTgwMjUyNzEyMTE@._V1_FMjpg_UX1000_.jpg",
        seasons: 4,
        type: "anime",
        trailerId: "M_OauHnAFc8"
    },
    {
        id: 202,
        title: "Demon Slayer",
        year: 2019,
        rating: 8.7,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://m.media-amazon.com/images/M/MV5BZjZjNzI5MDctY2Y4YS00NmM4LTljMmItZTFkOTExNGI3ODRhXkEyXkFqcGdeQXVyNjc3MjQzNTI@._V1_FMjpg_UX1000_.jpg",
        seasons: 3,
        type: "anime",
        trailerId: "VQGCKyvzIM4"
    },
    {
        id: 203,
        title: "One Piece",
        year: 1999,
        rating: 8.7,
        genre: ["action", "adventure", "comedy"],
        poster: "https://m.media-amazon.com/images/M/MV5BODcwNWE3OTMtMDc3MS00NDFjLWE1OTAtNDU3NjgxODMxY2UyXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_FMjpg_UX1000_.jpg",
        seasons: 20,
        type: "anime",
        trailerId: "Ades3pQbeh8"
    },
    {
        id: 204,
        title: "My Hero Academia",
        year: 2016,
        rating: 8.4,
        genre: ["action", "adventure", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/phuYuzqWW9ru8EA3HVjE9W2Rr3M.jpg",
        seasons: 6,
        type: "anime",
        trailerId: "wo--ZijmWzY"
    },
    {
        id: 205,
        title: "Death Note",
        year: 2006,
        rating: 9.0,
        genre: ["mystery", "thriller", "supernatural"],
        poster: "https://m.media-amazon.com/images/M/MV5BODkzMjhjYTQtYmQyOS00NmZlLTg3Y2UtYjkzN2JkNmRjY2FhXkEyXkFqcGdeQXVyNTM4MDQ5MDc@._V1_FMjpg_UX1000_.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "NlJZ-YgAt-c"
    },
    {
        id: 206,
        title: "Naruto: Shippuden",
        year: 2007,
        rating: 8.7,
        genre: ["action", "adventure", "comedy"],
        poster: "https://m.media-amazon.com/images/M/MV5BZGFiMWFhNDAtMzUyZS00NmQ2LTljNDYtMmZjNTc5MDUxMzViXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_FMjpg_UX1000_.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "t9W6dUQGf_I"
    },
    {
        id: 207,
        title: "Fullmetal Alchemist: Brotherhood",
        year: 2009,
        rating: 9.1,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5ZFUEOULaVml7pQuXxhpR2SmVUw.jpg",
        type: "anime",
        trailerId: "kw4TJ7WTkGk"
    },
    {
        id: 208,
        title: "Hunter x Hunter",
        year: 2011,
        rating: 9.0,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/i2EEr2uBvRlAwJ8d8zTG2Y19mIa.jpg",
        seasons: 6,
        type: "anime",
        trailerId: "faqmNf_ZlFE"
    },
    {
        id: 209,
        title: "Dragon Ball Z",
        year: 1989,
        rating: 8.8,
        genre: ["action", "adventure", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/i1lMlxir5E4jyeLlqS2bK1Cn3Tt.jpg",
        seasons: 9,
        type: "anime",
        trailerId: "sG6f8QkLmFE"
    },
    {
        id: 210,
        title: "Tokyo Revengers",
        year: 2021,
        rating: 8.0,
        genre: ["action", "drama", "supernatural"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/arB3L9pZZBSzUPSC8BEv8c3X0bF.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "7O6Qr6EGQ7w"
    },
    {
        id: 211,
        title: "Chainsaw Man",
        year: 2022,
        rating: 8.6,
        genre: ["action", "adventure", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/npdB6eFzizki0WaZ1OvKcJrWe97.jpg",
        seasons: 1,
        type: "anime", 
        trailerId: "DenYyh7l7oQ"
    },
    {
        id: 212,
        title: "Spy x Family",
        year: 2022,
        rating: 8.5,
        genre: ["action", "comedy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/3r4LYFuXrg3G8fepysr4xSLWnQL.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "45F4m1psmS0"
    },
    {
        id: 213,
        title: "Jujutsu Kaisen",
        year: 2020,
        rating: 8.6,
        genre: ["action", "fantasy", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/hFWP5HkbVEe40hrCg4BzTgZ6v0R.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "ynr6gpn7Xcw"
    },
    {
        id: 214,
        title: "Vinland Saga",
        year: 2019,
        rating: 8.8,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/9m5a7xwwGtSEmDp1v7G4pM0p0rJ.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "f3mQPrx7j6Q"
    },
    {
        id: 215,
        title: "Mob Psycho 100",
        year: 2016,
        rating: 8.6,
        genre: ["action", "comedy", "supernatural"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 3,
        type: "anime",
        trailerId: "X4u6CYkS0-0"
    },
    {
        id: 216,
        title: "One-Punch Man",
        year: 2015,
        rating: 8.7,
        genre: ["action", "comedy", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/iE3s0lG5QVd6hCUJzC7IPB6t6W5.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "PoooUfG8Z4M"
    },
    {
        id: 217,
        title: "Steins;Gate",
        year: 2011,
        rating: 9.0,
        genre: ["drama", "sci-fi", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/uM3DHwF1Z7k3X5TtU27V1dX3q4z.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "uMYhVXyUfAI"
    },
    {
        id: 218,
        title: "Code Geass",
        year: 2006,
        rating: 8.7,
        genre: ["action", "drama", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "H3v6K-1-bk0"
    },
    {
        id: 219,
        title: "Cowboy Bebop",
        year: 1998,
        rating: 8.9,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "EL-D9LrFJd4"
    },
    {
        id: 220,
        title: "Neon Genesis Evangelion",
        year: 1995,
        rating: 8.5,
        genre: ["action", "drama", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "13nSISwxrY4"
    },
    {
        id: 221,
        title: "Bleach",
        year: 2004,
        rating: 8.2,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/2EewmxXe70xUY2Z6Y9t45lprN7p.jpg",
        seasons: 16,
        type: "anime",
        trailerId: "hK5D3nK7zrM"
    },
    {
        id: 222,
        title: "Fairy Tail",
        year: 2009,
        rating: 7.5,
        genre: ["action", "adventure", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 9,
        type: "anime",
        trailerId: "atxYe-nq-9E"
    },
    {
        id: 223,
        title: "Sword Art Online",
        year: 2012,
        rating: 7.5,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 4,
        type: "anime",
        trailerId: "6ohYYtxfDCg"
    },
    {
        id: 224,
        title: "Attack on Titan: Junior High",
        year: 2015,
        rating: 6.8,
        genre: ["comedy", "parody"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "M_OauHnAFc8"
    },
    {
        id: 225,
        title: "The Promised Neverland",
        year: 2019,
        rating: 8.3,
        genre: ["drama", "fantasy", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "ApLudqucq-s"
    },
    {
        id: 226,
        title: "Dr. Stone",
        year: 2019,
        rating: 8.2,
        genre: ["adventure", "comedy", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 3,
        type: "anime",
        trailerId: "KxZEqKVCbE4"
    },
    {
        id: 227,
        title: "Fire Force",
        year: 2019,
        rating: 7.6,
        genre: ["action", "fantasy", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "6oeYlM4h6mA"
    },
    {
        id: 228,
        title: "That Time I Got Reincarnated as a Slime",
        year: 2018,
        rating: 8.1,
        genre: ["action", "adventure", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "X7DvV1N5P8Y"
    },
    {
        id: 229,
        title: "Kaguya-sama: Love Is War",
        year: 2019,
        rating: 8.5,
        genre: ["comedy", "drama", "romance"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 3,
        type: "anime",
        trailerId: "9UJpzMOvbP4"
    },
    {
        id: 230,
        title: "Haikyuu!!",
        year: 2014,
        rating: 8.7,
        genre: ["comedy", "drama", "sport"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 4,
        type: "anime",
        trailerId: "UaRj7H1FmNc"
    },
    {
        id: 231,
        title: "Your Lie in April",
        year: 2014,
        rating: 8.7,
        genre: ["drama", "music", "romance"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "3aL0gDZt6bE"
    },
    {
        id: 232,
        title: "Violet Evergarden",
        year: 2018,
        rating: 8.7,
        genre: ["drama", "fantasy", "slice of life"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "9gSqrG6lW8I"
    },
    {
        id: 233,
        title: "Made in Abyss",
        year: 2017,
        rating: 8.8,
        genre: ["adventure", "drama", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "M6bgKedFevI"
    },
    {
        id: 234,
        title: "Re:Zero - Starting Life in Another World",
        year: 2016,
        rating: 8.2,
        genre: ["drama", "fantasy", "thriller"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "wyx6JDQCslE"
    },
    {
        id: 235,
        title: "The Rising of the Shield Hero",
        year: 2019,
        rating: 8.0,
        genre: ["action", "adventure", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "oV3V7Z1SuAg"
    },
    {
        id: 236,
        title: "No Game No Life",
        year: 2014,
        rating: 8.1,
        genre: ["adventure", "comedy", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "u8kXJzlK9uY"
    },
    {
        id: 237,
        title: "Konosuba: God's Blessing on This Wonderful World!",
        year: 2016,
        rating: 8.1,
        genre: ["adventure", "comedy", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "L6p2nom1ZkE"
    },
    {
        id: 238,
        title: "Overlord",
        year: 2015,
        rating: 7.9,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 4,
        type: "anime",
        trailerId: "6vw7q4bJ4L4"
    },
    {
        id: 239,
        title: "The Devil is a Part-Timer!",
        year: 2013,
        rating: 7.7,
        genre: ["comedy", "fantasy", "slice of life"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "pMan5RIYcCk"
    },
    {
        id: 240,
        title: "Food Wars! Shokugeki no Soma",
        year: 2015,
        rating: 8.2,
        genre: ["comedy", "drama", "slice of life"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 5,
        type: "anime",
        trailerId: "oZgR4WY2GQk"
    },

    // ANIME BARU 2023-2024 (45 anime)
    {
        id: 241,
        title: "Frieren: Beyond Journey's End",
        year: 2023,
        rating: 9.1,
        genre: ["fantasy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/a1B2C3D4E5F6G7H8I9J0K1L2M3N4.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "a2B3C4D5E6F7"
    },
    {
        id: 242,
        title: "Oshi no Ko",
        year: 2023,
        rating: 8.9,
        genre: ["drama", "mystery"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/b2C3D4E5F6G7H8I9J0K1L2M3N4O5.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "b3C4D5E6F7G8"
    },
    {
        id: 243,
        title: "Heavenly Delusion",
        year: 2023,
        rating: 8.4,
        genre: ["sci-fi", "mystery"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/c3D4E5F6G7H8I9J0K1L2M3N4O5P6.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "c4D5E6F7G8H9"
    },
    {
        id: 244,
        title: "Vinland Saga Season 2",
        year: 2023,
        rating: 9.0,
        genre: ["action", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/9m5a7xwwGtSEmDp1v7G4pM0p0rJ.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "f3mQPrx7j6Q"
    },
    {
        id: 245,
        title: "Demon Slayer: Swordsmith Village Arc",
        year: 2023,
        rating: 8.5,
        genre: ["action", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/d4E5F6G7H8I9J0K1L2M3N4O5P6Q7.jpg",
        seasons: 3,
        type: "anime",
        trailerId: "VQGCKyvzIM4"
    },
    {
        id: 246,
        title: "Jujutsu Kaisen Season 2",
        year: 2023,
        rating: 9.2,
        genre: ["action", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/e5F6G7H8I9J0K1L2M3N4O5P6Q7R8.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "ynr6gpn7Xcw"
    },
    {
        id: 247,
        title: "Attack on Titan: The Final Season Part 3",
        year: 2023,
        rating: 9.4,
        genre: ["action", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/f6G7H8I9J0K1L2M3N4O5P6Q7R8S9.jpg",
        seasons: 4,
        type: "anime",
        trailerId: "M_OauHnAFc8"
    },
    {
        id: 248,
        title: "Bocchi the Rock!",
        year: 2022,
        rating: 8.7,
        genre: ["comedy", "music"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/g7H8I9J0K1L2M3N4O5P6Q7R8S9T0.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "h8I9J0K1L2M3"
    },
    {
        id: 249,
        title: "Cyberpunk: Edgerunners",
        year: 2022,
        rating: 8.7,
        genre: ["sci-fi", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/h8I9J0K1L2M3N4O5P6Q7R8S9T0U1.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "i9J0K1L2M3N4"
    },
    {
        id: 250,
        title: "Spy x Family Season 1",
        year: 2022,
        rating: 8.5,
        genre: ["action", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/3r4LYFuXrg3G8fepysr4xSLWnQL.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "45F4m1psmS0"
    },
    {
        id: 251,
        title: "Chainsaw Man",
        year: 2022,
        rating: 8.6,
        genre: ["action", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/npdB6eFzizki0WaZ1OvKcJrWe97.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "DenYyh7l7oQ"
    },
    {
        id: 252,
        title: "Bleach: Thousand-Year Blood War",
        year: 2022,
        rating: 9.1,
        genre: ["action", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/2EewmxXe70xUY2Z6Y9t45lprN7p.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "hK5D3nK7zrM"
    },
    {
        id: 253,
        title: "My Hero Academia Season 6",
        year: 2022,
        rating: 8.4,
        genre: ["action", "superhero"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/phuYuzqWW9ru8EA3HVjE9W2Rr3M.jpg",
        seasons: 6,
        type: "anime",
        trailerId: "wo--ZijmWzY"
    },
    {
        id: 254,
        title: "Mob Psycho 100 III",
        year: 2022,
        rating: 8.9,
        genre: ["action", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5vR12WmllkXyTpBfNTcLv9CbVFp.jpg",
        seasons: 3,
        type: "anime",
        trailerId: "X4u6CYkS0-0"
    },
    {
        id: 255,
        title: "Blue Lock",
        year: 2022,
        rating: 8.3,
        genre: ["sport", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/j0K1L2M3N4O5P6Q7R8S9T0U1V2W3.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "k1L2M3N4O5P6"
    },
    {
        id: 256,
        title: "Eminence in Shadow",
        year: 2022,
        rating: 8.2,
        genre: ["comedy", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/k1L2M3N4O5P6Q7R8S9T0U1V2W3X4.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "l2M3N4O5P6Q7"
    },
    {
        id: 257,
        title: "Trigun Stampede",
        year: 2023,
        rating: 8.1,
        genre: ["action", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/l2M3N4O5P6Q7R8S9T0U1V2W3X4Y5.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "m3N4O5P6Q7R8"
    },
    {
        id: 258,
        title: "Hell's Paradise",
        year: 2023,
        rating: 8.3,
        genre: ["action", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/m3N4O5P6Q7R8S9T0U1V2W3X4Y5Z6.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "n4O5P6Q7R8S9"
    },
    {
        id: 259,
        title: "Zom 100: Bucket List of the Dead",
        year: 2023,
        rating: 8.0,
        genre: ["comedy", "horror"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/n4O5P6Q7R8S9T0U1V2W3X4Y5Z6A7.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "o5P6Q7R8S9T0"
    },
    {
        id: 260,
        title: "Undead Unluck",
        year: 2023,
        rating: 7.9,
        genre: ["action", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/o5P6Q7R8S9T0U1V2W3X4Y5Z6A7B8.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "p6Q7R8S9T0U1"
    },
    {
        id: 261,
        title: "The Apothecary Diaries",
        year: 2023,
        rating: 8.6,
        genre: ["mystery", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/p6Q7R8S9T0U1V2W3X4Y5Z6A7B8C9.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "q7R8S9T0U1V2"
    },
    {
        id: 262,
        title: "Sousou no Frieren",
        year: 2023,
        rating: 9.1,
        genre: ["fantasy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/q7R8S9T0U1V2W3X4Y5Z6A7B8C9D0.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "r8S9T0U1V2W3"
    },
    {
        id: 263,
        title: "The Rising of the Shield Hero Season 3",
        year: 2023,
        rating: 7.5,
        genre: ["action", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/r8S9T0U1V2W3X4Y5Z6A7B8C9D0E1.jpg",
        seasons: 3,
        type: "anime",
        trailerId: "s9T0U1V2W3X4"
    },
    {
        id: 264,
        title: "Goblin Slayer II",
        year: 2023,
        rating: 7.6,
        genre: ["action", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/s9T0U1V2W3X4Y5Z6A7B8C9D0E1F2.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "t0U1V2W3X4Y5"
    },
    {
        id: 265,
        title: "The Eminence in Shadow Season 2",
        year: 2023,
        rating: 8.3,
        genre: ["comedy", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/t0U1V2W3X4Y5Z6A7B8C9D0E1F2G3.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "u1V2W3X4Y5Z6"
    },
    {
        id: 266,
        title: "Dr. Stone: New World",
        year: 2023,
        rating: 8.2,
        genre: ["adventure", "sci-fi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/u1V2W3X4Y5Z6A7B8C9D0E1F2G3H4.jpg",
        seasons: 3,
        type: "anime",
        trailerId: "v2W3X4Y5Z6A7"
    },
    {
        id: 267,
        title: "Mushoku Tensei: Jobless Reincarnation Season 2",
        year: 2023,
        rating: 8.5,
        genre: ["fantasy", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/v2W3X4Y5Z6A7B8C9D0E1F2G3H4I5.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "w3X4Y5Z6A7B8"
    },
    {
        id: 268,
        title: "That Time I Got Reincarnated as a Slime Season 3",
        year: 2024,
        rating: 8.4,
        genre: ["fantasy", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/w3X4Y5Z6A7B8C9D0E1F2G3H4I5J6.jpg",
        seasons: 3,
        type: "anime",
        trailerId: "x4Y5Z6A7B8C9"
    },
    {
        id: 269,
        title: "One Piece: Egghead Arc",
        year: 2024,
        rating: 8.7,
        genre: ["action", "adventure"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/x4Y5Z6A7B8C9D0E1F2G3H4I5J6K7.jpg",
        seasons: 21,
        type: "anime",
        trailerId: "y5Z6A7B8C9D0"
    },
    {
        id: 270,
        title: "Solo Leveling",
        year: 2024,
        rating: 8.8,
        genre: ["action", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/y5Z6A7B8C9D0E1F2G3H4I5J6K7L8.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "z6A7B8C9D0E1"
    },
    {
        id: 271,
        title: "Delicious in Dungeon",
        year: 2024,
        rating: 8.3,
        genre: ["comedy", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/z6A7B8C9D0E1F2G3H4I5J6K7L8M9.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "a7B8C9D0E1F2"
    },
    {
        id: 272,
        title: "The Wrong Way to Use Healing Magic",
        year: 2024,
        rating: 7.8,
        genre: ["fantasy", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/a7B8C9D0E1F2G3H4I5J6K7L8M9N0.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "b8C9D0E1F2G3"
    },
    {
        id: 273,
        title: "The Unwanted Undead Adventurer",
        year: 2024,
        rating: 7.6,
        genre: ["fantasy", "adventure"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/b8C9D0E1F2G3H4I5J6K7L8M9N0O1.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "c9D0E1F2G3H4"
    },
    {
        id: 274,
        title: "Sengoku Youko",
        year: 2024,
        rating: 8.1,
        genre: ["action", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/c9D0E1F2G3H4I5J6K7L8M9N0O1P2.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "d0E1F2G3H4I5"
    },
    {
        id: 275,
        title: "The Dangers in My Heart Season 2",
        year: 2024,
        rating: 8.4,
        genre: ["romance", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/d0E1F2G3H4I5J6K7L8M9N0O1P2Q3.jpg",
        seasons: 2,
        type: "anime",
        trailerId: "e1F2G3H4I5J6"
    },
    {
        id: 276,
        title: "A Sign of Affection",
        year: 2024,
        rating: 8.2,
        genre: ["romance", "drama"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/e1F2G3H4I5J6K7L8M9N0O1P2Q3R4.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "f2G3H4I5J6K7"
    },
    {
        id: 277,
        title: "7th Time Loop: The Villainess Enjoys a Carefree Life",
        year: 2024,
        rating: 7.9,
        genre: ["fantasy", "romance"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/f2G3H4I5J6K7L8M9N0O1P2Q3R4S5.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "g3H4I5J6K7L8"
    },
    {
        id: 278,
        title: "The Foolish Angel Dances with the Devil",
        year: 2024,
        rating: 7.7,
        genre: ["comedy", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/g3H4I5J6K7L8M9N0O1P2Q3R4S5T6.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "h4I5J6K7L8M9"
    },
    {
        id: 279,
        title: "Sasaki and Peeps",
        year: 2024,
        rating: 7.8,
        genre: ["fantasy", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/h4I5J6K7L8M9N0O1P2Q3R4S5T6U7.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "i5J6K7L8M9N0"
    },
    {
        id: 280,
        title: "Metallic Rouge",
        year: 2024,
        rating: 7.5,
        genre: ["sci-fi", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/i5J6K7L8M9N0O1P2Q3R4S5T6U7V8.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "j6K7L8M9N0O1"
    },
    {
        id: 281,
        title: "Brave Bang Bravern!",
        year: 2024,
        rating: 7.6,
        genre: ["mecha", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/j6K7L8M9N0O1P2Q3R4S5T6U7V8W9.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "k7L8M9N0O1P2"
    },
    {
        id: 282,
        title: "The Witch and the Beast",
        year: 2024,
        rating: 7.9,
        genre: ["fantasy", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/k7L8M9N0O1P2Q3R4S5T6U7V8W9X0.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "l8M9N0O1P2Q3"
    },
    {
        id: 283,
        title: "Villainess Level 99",
        year: 2024,
        rating: 7.8,
        genre: ["fantasy", "comedy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/l8M9N0O1P2Q3R4S5T6U7V8W9X0Y1.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "m9N0O1P2Q3R4"
    },
    {
        id: 284,
        title: "The Strongest Tank's Labyrinth Raids",
        year: 2024,
        rating: 7.4,
        genre: ["fantasy", "action"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/m9N0O1P2Q3R4S5T6U7V8W9X0Y1Z2.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "n0O1P2Q3R4S5"
    },
    {
        id: 285,
        title: "Chained Soldier",
        year: 2024,
        rating: 7.3,
        genre: ["action", "ecchi"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/n0O1P2Q3R4S5T6U7V8W9X0Y1Z2A3.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "o1P2Q3R4S5T6"
    },

    // ANIME 2025 (2 anime)
    {
        id: 501,
        title: "Attack on Titan: Final Chapter Part 3",
        year: 2025,
        rating: 9.4,
        genre: ["action", "drama", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w260_and_h390_bestv2/sfbSjGlLHsvFQrMUSNR9RrwZgV1.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "M_OauHnAFc8"
    },
    {
        id: 502,
        title: "Demon Slayer: Infinity Castle Arc",
        year: 2025,
        rating: 9.3,
        genre: ["action", "adventure", "fantasy"],
        poster: "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/nTvM4mhqN1HIvOa6JINXphTZ1b8.jpg",
        seasons: 1,
        type: "anime",
        trailerId: "VQGCKyvzIM4"
    }
];

// Gabungkan semua data untuk pencarian
const allItems = [...movies, ...tvSeries, ...animeSeries];

// Fallback image base64
const fallbackImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgdmlld0JveD0iMCAwIDMwMCA0NTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSI0NTAiIGZpbGw9IiMxNjIxM2UiLz48dGV4dCB4PSIxNTAiIHk9IjIyNSIgZmlsbD0iI2YxZjFmMSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi data
    initApp();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load data awal
    loadPopularMovies();
    loadAllMovies();
    loadTVSeries();
    loadAnime();
    loadTop10();
    loadWatchlistPreview();
    loadWatchlistPage();
    
    // Setup genre buttons
    setupGenreButtons();
    
    // Setup video modal
    setupVideoModal();
});

function initApp() {
    // Inisialisasi watchlist di localStorage jika belum ada
    if (!localStorage.getItem('watchlist')) {
        localStorage.setItem('watchlist', JSON.stringify([]));
    }
    // Inisialisasi favorites di localStorage jika belum ada
    if (!localStorage.getItem('favorites')) {
        localStorage.setItem('favorites', JSON.stringify([]));
    }
}

function setupEventListeners() {
    // Navigasi
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            navigateToPage(pageId);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Logo click untuk kembali ke home
    document.querySelector('.logo').addEventListener('click', function() {
        navigateToPage('home');
        
        // Update active nav link
        navLinks.forEach(l => l.classList.remove('active'));
        document.querySelector('.nav-link[data-page="home"]').classList.add('active');
    });
    
    // Tombol explore
    const exploreBtn = document.getElementById('explore-btn');
    const exploreWatchlistBtn = document.getElementById('explore-watchlist-btn');
    const exploreWatchlistPageBtn = document.getElementById('explore-watchlist-page-btn');
    
    if (exploreBtn) exploreBtn.addEventListener('click', exploreMovies);
    if (exploreWatchlistBtn) exploreWatchlistBtn.addEventListener('click', exploreMovies);
    if (exploreWatchlistPageBtn) exploreWatchlistPageBtn.addEventListener('click', exploreMovies);
    
    // Filter untuk halaman home
    const genreFilter = document.getElementById('genre-filter');
    const sortFilter = document.getElementById('sort-filter');
    if (genreFilter) genreFilter.addEventListener('change', loadPopularMovies);
    if (sortFilter) sortFilter.addEventListener('change', loadPopularMovies);
    
    // Filter untuk halaman movies
    const moviesGenreFilter = document.getElementById('movies-genre-filter');
    const moviesYearFilter = document.getElementById('movies-year-filter');
    const moviesSortFilter = document.getElementById('movies-sort-filter');
    if (moviesGenreFilter) moviesGenreFilter.addEventListener('change', loadAllMovies);
    if (moviesYearFilter) moviesYearFilter.addEventListener('change', loadAllMovies);
    if (moviesSortFilter) moviesSortFilter.addEventListener('change', loadAllMovies);
    
    // Filter untuk halaman TV
    const tvGenreFilter = document.getElementById('tv-genre-filter');
    const tvSortFilter = document.getElementById('tv-sort-filter');
    if (tvGenreFilter) tvGenreFilter.addEventListener('change', loadTVSeries);
    if (tvSortFilter) tvSortFilter.addEventListener('change', loadTVSeries);
    
    // Filter untuk halaman anime
    const animeGenreFilter = document.getElementById('anime-genre-filter');
    const animeSortFilter = document.getElementById('anime-sort-filter');
    if (animeGenreFilter) animeGenreFilter.addEventListener('change', loadAnime);
    if (animeSortFilter) animeSortFilter.addEventListener('change', loadAnime);
    
    // Filter untuk halaman top10
    const top10Filter = document.getElementById('top10-type-filter');
    const top10YearFilter = document.getElementById('top10-year-filter');
    if (top10Filter) top10Filter.addEventListener('change', loadTop10);
    if (top10YearFilter) top10YearFilter.addEventListener('change', loadTop10);
    
    // Filter untuk halaman watchlist
    const watchlistTypeFilter = document.getElementById('watchlist-type-filter');
    const watchlistStatusFilter = document.getElementById('watchlist-status-filter');
    if (watchlistTypeFilter) watchlistTypeFilter.addEventListener('change', loadWatchlistPage);
    if (watchlistStatusFilter) watchlistStatusFilter.addEventListener('change', loadWatchlistPage);
    
    // Pencarian
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = this.value.trim();
                if (searchTerm) {
                    performSearch(searchTerm);
                    this.value = '';
                }
            }
        });
    }
}

function setupVideoModal() {
    const modal = document.getElementById('video-modal');
    const closeBtn = document.querySelector('.close-btn');
    const videoPlayer = document.getElementById('video-player');
    
    // Close modal ketika klik close button
    closeBtn.addEventListener('click', closeVideoModal);
    
    // Close modal ketika klik di luar konten
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeVideoModal();
        }
    });
    
    // Close modal dengan ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeVideoModal();
        }
    });
}

function openVideoModal(item) {
    const modal = document.getElementById('video-modal');
    const videoPlayer = document.getElementById('video-player');
    const videoTitle = document.getElementById('video-title');
    const videoDescription = document.getElementById('video-description');
    
    if (item.trailerId) {
        videoPlayer.src = `https://www.youtube.com/embed/${item.trailerId}?autoplay=1`;
        videoTitle.textContent = `${item.title} - Trailer`;
        videoDescription.textContent = item.description || `Watch the trailer for ${item.title}`;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    } else {
        showNotification('Trailer tidak tersedia untuk ' + item.title);
    }
}

function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    const videoPlayer = document.getElementById('video-player');
    
    videoPlayer.src = '';
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function exploreMovies() {
    navigateToPage('movies');
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const moviesLink = document.querySelector('.nav-link[data-page="movies"]');
    if (moviesLink) moviesLink.classList.add('active');
}

function setupGenreButtons() {
    // Setup genre buttons untuk halaman movies
    const moviesGenres = [...new Set(movies.flatMap(movie => movie.genre))];
    const moviesGenreContainer = document.getElementById('movies-genre-buttons');
    if (moviesGenreContainer) {
        moviesGenreContainer.innerHTML = '<button class="genre-btn active" data-genre="all">Semua</button>';
        
        moviesGenres.forEach(genre => {
            const button = document.createElement('button');
            button.className = 'genre-btn';
            button.textContent = genre.charAt(0).toUpperCase() + genre.slice(1);
            button.setAttribute('data-genre', genre);
            moviesGenreContainer.appendChild(button);
            
            button.addEventListener('click', function() {
                moviesGenreContainer.querySelectorAll('.genre-btn').forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                loadAllMovies();
            });
        });
    }
    
    // Setup genre buttons untuk halaman TV
    const tvGenres = [...new Set(tvSeries.flatMap(series => series.genre))];
    const tvGenreContainer = document.getElementById('tv-genre-buttons');
    if (tvGenreContainer) {
        tvGenreContainer.innerHTML = '<button class="genre-btn active" data-genre="all">Semua</button>';
        
        tvGenres.forEach(genre => {
            const button = document.createElement('button');
            button.className = 'genre-btn';
            button.textContent = genre.charAt(0).toUpperCase() + genre.slice(1);
            button.setAttribute('data-genre', genre);
            tvGenreContainer.appendChild(button);
            
            button.addEventListener('click', function() {
                tvGenreContainer.querySelectorAll('.genre-btn').forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                loadTVSeries();
            });
        });
    }
    
    // Setup genre buttons untuk halaman anime
    const animeGenres = [...new Set(animeSeries.flatMap(anime => anime.genre))];
    const animeGenreContainer = document.getElementById('anime-genre-buttons');
    if (animeGenreContainer) {
        animeGenreContainer.innerHTML = '<button class="genre-btn active" data-genre="all">Semua</button>';
        
        animeGenres.forEach(genre => {
            const button = document.createElement('button');
            button.className = 'genre-btn';
            button.textContent = genre.charAt(0).toUpperCase() + genre.slice(1);
            button.setAttribute('data-genre', genre);
            animeGenreContainer.appendChild(button);
            
            button.addEventListener('click', function() {
                animeGenreContainer.querySelectorAll('.genre-btn').forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                loadAnime();
            });
        });
    }
}

function navigateToPage(pageId) {
    // Sembunyikan semua halaman
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Tampilkan halaman yang dipilih
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Jika halaman watchlist atau top10, refresh data
    if (pageId === 'watchlist') {
        loadWatchlistPage();
    } else if (pageId === 'top10') {
        loadTop10();
    }
    
    // Scroll ke atas
    window.scrollTo(0, 0);
}

function loadPopularMovies() {
    const genreFilter = document.getElementById('genre-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    if (!genreFilter || !sortFilter) return;
    
    const genreValue = genreFilter.value;
    const sortValue = sortFilter.value;
    
    let filteredMovies = [...movies];
    
    // Filter berdasarkan genre
    if (genreValue !== 'all') {
        filteredMovies = filteredMovies.filter(movie => 
            movie.genre.includes(genreValue)
        );
    }
    
    // Sort berdasarkan pilihan
    if (sortValue === 'rating') {
        filteredMovies.sort((a, b) => b.rating - a.rating);
    } else if (sortValue === 'popular') {
        // Untuk demo, kita anggap film dengan rating tinggi lebih populer
        filteredMovies.sort((a, b) => b.rating - a.rating);
    } else { // newest
        filteredMovies.sort((a, b) => b.year - a.year);
    }
    
    // Ambil 6 film teratas
    filteredMovies = filteredMovies.slice(0, 6);
    
    // Render film
    const moviesGrid = document.getElementById('popular-movies');
    if (!moviesGrid) return;
    
    moviesGrid.innerHTML = '';
    
    filteredMovies.forEach(movie => {
        moviesGrid.appendChild(createMovieCard(movie));
    });
}

function loadAllMovies() {
    const genreFilter = document.getElementById('movies-genre-filter');
    const yearFilter = document.getElementById('movies-year-filter');
    const sortFilter = document.getElementById('movies-sort-filter');
    const activeGenreBtn = document.querySelector('#movies-genre-buttons .genre-btn.active');
    
    if (!genreFilter || !yearFilter || !sortFilter) return;
    
    const genreValue = genreFilter.value;
    const yearValue = yearFilter.value;
    const sortValue = sortFilter.value;
    const activeGenre = activeGenreBtn ? activeGenreBtn.getAttribute('data-genre') : 'all';
    
    let filteredMovies = [...movies];
    
    // Filter berdasarkan genre dari dropdown
    if (genreValue !== 'all') {
        filteredMovies = filteredMovies.filter(movie => 
            movie.genre.includes(genreValue)
        );
    }
    
    // Filter berdasarkan genre dari buttons
    if (activeGenre !== 'all') {
        filteredMovies = filteredMovies.filter(movie => 
            movie.genre.includes(activeGenre)
        );
    }
    
    // Filter berdasarkan tahun
    if (yearValue !== 'all') {
        filteredMovies = filteredMovies.filter(movie => 
            movie.year === parseInt(yearValue)
        );
    }
    
    // Sort berdasarkan pilihan
    if (sortValue === 'rating') {
        filteredMovies.sort((a, b) => b.rating - a.rating);
    } else if (sortValue === 'title') {
        filteredMovies.sort((a, b) => a.title.localeCompare(b.title));
    } else { // newest
        filteredMovies.sort((a, b) => b.year - a.year);
    }
    
    // Render film
    const moviesGrid = document.getElementById('all-movies');
    if (!moviesGrid) return;
    
    moviesGrid.innerHTML = '';
    
    filteredMovies.forEach(movie => {
        moviesGrid.appendChild(createMovieCard(movie));
    });
}

function loadTVSeries() {
    const genreFilter = document.getElementById('tv-genre-filter');
    const sortFilter = document.getElementById('tv-sort-filter');
    const activeGenreBtn = document.querySelector('#tv-genre-buttons .genre-btn.active');
    
    if (!genreFilter || !sortFilter) return;
    
    const genreValue = genreFilter.value;
    const sortValue = sortFilter.value;
    const activeGenre = activeGenreBtn ? activeGenreBtn.getAttribute('data-genre') : 'all';
    
    let filteredSeries = [...tvSeries];
    
    // Filter berdasarkan genre dari dropdown
    if (genreValue !== 'all') {
        filteredSeries = filteredSeries.filter(series => 
            series.genre.includes(genreValue)
        );
    }
    
    // Filter berdasarkan genre dari buttons
    if (activeGenre !== 'all') {
        filteredSeries = filteredSeries.filter(series => 
            series.genre.includes(activeGenre)
        );
    }
    
    // Sort berdasarkan pilihan
    if (sortValue === 'rating') {
        filteredSeries.sort((a, b) => b.rating - a.rating);
    } else if (sortValue === 'newest') {
        filteredSeries.sort((a, b) => b.year - a.year);
    } else { // popular
        // Untuk demo, kita anggap series dengan rating tinggi lebih populer
        filteredSeries.sort((a, b) => b.rating - a.rating);
    }
    
    // Render series
    const seriesGrid = document.getElementById('tv-series');
    if (!seriesGrid) return;
    
    seriesGrid.innerHTML = '';
    
    filteredSeries.forEach(series => {
        seriesGrid.appendChild(createTVSeriesCard(series));
    });
}

function loadAnime() {
    const genreFilter = document.getElementById('anime-genre-filter');
    const sortFilter = document.getElementById('anime-sort-filter');
    const activeGenreBtn = document.querySelector('#anime-genre-buttons .genre-btn.active');
    
    if (!genreFilter || !sortFilter) return;
    
    const genreValue = genreFilter.value;
    const sortValue = sortFilter.value;
    const activeGenre = activeGenreBtn ? activeGenreBtn.getAttribute('data-genre') : 'all';
    
    let filteredAnime = [...animeSeries];
    
    // Filter berdasarkan genre dari dropdown
    if (genreValue !== 'all') {
        filteredAnime = filteredAnime.filter(anime => 
            anime.genre.includes(genreValue)
        );
    }
    
    // Filter berdasarkan genre dari buttons
    if (activeGenre !== 'all') {
        filteredAnime = filteredAnime.filter(anime => 
            anime.genre.includes(activeGenre)
        );
    }
    
    // Sort berdasarkan pilihan
    if (sortValue === 'rating') {
        filteredAnime.sort((a, b) => b.rating - a.rating);
    } else if (sortValue === 'newest') {
        filteredAnime.sort((a, b) => b.year - a.year);
    } else { // popular
        // Untuk demo, kita anggap anime dengan rating tinggi lebih populer
        filteredAnime.sort((a, b) => b.rating - a.rating);
    }
    
    // Render anime
    const animeGrid = document.getElementById('anime-series');
    if (!animeGrid) return;
    
    animeGrid.innerHTML = '';
    
    filteredAnime.forEach(anime => {
        animeGrid.appendChild(createAnimeCard(anime));
    });
}

function loadTop10() {
    const typeFilter = document.getElementById('top10-type-filter');
    const yearFilter = document.getElementById('top10-year-filter');
    
    if (!typeFilter || !yearFilter) return;
    
    const typeValue = typeFilter.value;
    const yearValue = yearFilter.value;
    
    let itemsToSort = [];
    
    if (typeValue === 'movie') {
        itemsToSort = [...movies];
    } else if (typeValue === 'tv') {
        itemsToSort = [...tvSeries];
    } else if (typeValue === 'anime') {
        itemsToSort = [...animeSeries];
    } else {
        itemsToSort = [...allItems];
    }
    
    // Filter berdasarkan tahun yang dipilih
    if (yearValue !== 'alltime') {
        itemsToSort = itemsToSort.filter(item => item.year === parseInt(yearValue));
    }
    
    // Urutkan berdasarkan rating dan ambil 10 teratas
    const top10 = itemsToSort
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 10);
    
    // Render top 10
    const top10List = document.getElementById('top10-list');
    if (!top10List) return;
    
    top10List.innerHTML = '';
    
    if (top10.length === 0) {
        top10List.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-film"></i>
                <h3>Tidak ada data untuk tahun ${yearValue}</h3>
                <p>Coba pilih kategori atau tahun yang berbeda.</p>
            </div>
        `;
        return;
    }
    
    top10.forEach((item, index) => {
        const top10Item = document.createElement('div');
        top10Item.className = 'top10-item';
        
        top10Item.innerHTML = `
            <div class="top10-rank">${index + 1}</div>
            <img src="${item.poster}" alt="${item.title}" class="top10-poster" onerror="this.src='${fallbackImage}'">
            <div class="top10-info">
                <h3 class="top10-title">${item.title}</h3>
                <div class="top10-meta">
                    <span>${item.year}</span>
                    <span class="top10-rating"><i class="fas fa-star"></i> ${item.rating}</span>
                    <span>${item.type === 'movie' ? 'Film' : item.type === 'tv' ? 'Seri TV' : 'Anime'}</span>
                </div>
                <div class="top10-actions">
                    <button class="action-btn watchlist-btn" data-id="${item.id}">
                        <i class="fas fa-plus"></i> Watchlist
                    </button>
                    <button class="action-btn favorite-btn" data-id="${item.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                    ${item.trailerId ? `<button class="watch-trailer-btn" data-id="${item.id}">
                        <i class="fas fa-play"></i> Trailer
                    </button>` : ''}
                </div>
            </div>
        `;
        
        // Update semua tombol
        updateCardButtons(top10Item, item.id);
        
        top10List.appendChild(top10Item);
    });
}

function loadWatchlistPreview() {
    const watchlist = JSON.parse(localStorage.getItem('watchlist'));
    
    // Tampilkan atau sembunyikan empty state
    const emptyState = document.getElementById('watchlist-empty');
    const watchlistGrid = document.getElementById('watchlist-preview');
    
    if (!emptyState || !watchlistGrid) return;
    
    if (watchlist.length === 0) {
        emptyState.style.display = 'block';
        watchlistGrid.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
        watchlistGrid.style.display = 'grid';
        
        // Ambil 4 item terbaru
        const recentItems = watchlist
            .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
            .slice(0, 4);
        
        // Render watchlist preview
        watchlistGrid.innerHTML = '';
        
        recentItems.forEach(item => {
            const mediaItem = allItems.find(m => m.id === item.id);
            if (mediaItem) {
                if (mediaItem.type === 'movie') {
                    watchlistGrid.appendChild(createMovieCard(mediaItem, true, item.watched));
                } else if (mediaItem.type === 'tv') {
                    watchlistGrid.appendChild(createTVSeriesCard(mediaItem, true, item.watched));
                } else if (mediaItem.type === 'anime') {
                    watchlistGrid.appendChild(createAnimeCard(mediaItem, true, item.watched));
                }
            }
        });
    }
}

function loadWatchlistPage() {
    const watchlist = JSON.parse(localStorage.getItem('watchlist'));
    const typeFilter = document.getElementById('watchlist-type-filter');
    const statusFilter = document.getElementById('watchlist-status-filter');
    
    if (!typeFilter || !statusFilter) return;
    
    const typeValue = typeFilter.value;
    const statusValue = statusFilter.value;
    
    let filteredWatchlist = [...watchlist];
    
    // Filter berdasarkan tipe
    if (typeValue !== 'all') {
        filteredWatchlist = filteredWatchlist.filter(item => {
            const mediaItem = allItems.find(m => m.id === item.id);
            return mediaItem && mediaItem.type === typeValue;
        });
    }
    
    // Filter berdasarkan status ditonton
    if (statusValue === 'watched') {
        filteredWatchlist = filteredWatchlist.filter(item => item.watched);
    } else if (statusValue === 'unwatched') {
        filteredWatchlist = filteredWatchlist.filter(item => !item.watched);
    }
    
    // Update statistik
    updateWatchlistStats(watchlist);
    
    // Tampilkan atau sembunyikan empty state
    const emptyState = document.getElementById('watchlist-page-empty');
    const watchlistGrid = document.getElementById('watchlist-movies');
    
    if (!emptyState || !watchlistGrid) return;
    
    if (filteredWatchlist.length === 0) {
        emptyState.style.display = 'block';
        watchlistGrid.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
        watchlistGrid.style.display = 'grid';
        
        // Urutkan berdasarkan tanggal ditambahkan (terbaru pertama)
        filteredWatchlist.sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate));
        
        // Render watchlist
        watchlistGrid.innerHTML = '';
        
        filteredWatchlist.forEach(item => {
            const mediaItem = allItems.find(m => m.id === item.id);
            if (mediaItem) {
                if (mediaItem.type === 'movie') {
                    watchlistGrid.appendChild(createMovieCard(mediaItem, true, item.watched));
                } else if (mediaItem.type === 'tv') {
                    watchlistGrid.appendChild(createTVSeriesCard(mediaItem, true, item.watched));
                } else if (mediaItem.type === 'anime') {
                    watchlistGrid.appendChild(createAnimeCard(mediaItem, true, item.watched));
                }
            }
        });
    }
}

function updateWatchlistStats(watchlist) {
    const total = watchlist.length;
    const watched = watchlist.filter(item => item.watched).length;
    const unwatched = total - watched;
    
    const totalElement = document.getElementById('total-watchlist');
    const watchedElement = document.getElementById('watched-count');
    const unwatchedElement = document.getElementById('unwatched-count');
    
    if (totalElement) totalElement.textContent = total;
    if (watchedElement) watchedElement.textContent = watched;
    if (unwatchedElement) unwatchedElement.textContent = unwatched;
}

function createMovieCard(movie, isInWatchlist = false, isWatched = false) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.setAttribute('data-id', movie.id);
    
    // Cek apakah film sudah ada di watchlist
    const watchlist = JSON.parse(localStorage.getItem('watchlist'));
    const watchlistItem = watchlist.find(item => item.id === movie.id);
    const inWatchlist = !!watchlistItem;
    const watched = inWatchlist ? watchlistItem.watched : false;
    
    // Cek apakah film sudah ada di favorites
    const favorites = JSON.parse(localStorage.getItem('favorites'));
    const isFavorite = favorites.includes(movie.id);
    
    card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" onerror="this.src='${fallbackImage}'">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">
                <span>${movie.year}</span>
                <span class="movie-rating"><i class="fas fa-star"></i> ${movie.rating}</span>
            </div>
            <p>${movie.description ? movie.description.substring(0, 100) + '...' : ''}</p>
            <div class="movie-actions">
                <div class="action-buttons">
                    <button class="action-btn watchlist-btn ${inWatchlist ? 'in-watchlist' : ''}" data-id="${movie.id}">
                        <i class="fas ${inWatchlist ? 'fa-check' : 'fa-plus'}"></i> 
                        ${inWatchlist ? (watched ? 'Ditonton' : 'Ditambahkan') : 'Watchlist'}
                    </button>
                    <button class="action-btn favorite-btn ${isFavorite ? 'favorited' : ''}" data-id="${movie.id}">
                        <i class="fas ${isFavorite ? 'fa-heart' : 'fa-heart'}"></i>
                    </button>
                </div>
                ${movie.trailerId ? `<button class="watch-trailer-btn" data-id="${movie.id}">
                    <i class="fas fa-play"></i> Trailer
                </button>` : ''}
            </div>
        </div>
    `;
    
    // Tambahkan event listener untuk tombol watchlist
    const watchlistBtn = card.querySelector('.watchlist-btn');
    watchlistBtn.addEventListener('click', function() {
        toggleWatchlist(movie.id, this);
    });
    
    // Tambahkan event listener untuk tombol favorite
    const favoriteBtn = card.querySelector('.favorite-btn');
    favoriteBtn.addEventListener('click', function() {
        toggleFavorite(movie.id, this);
    });
    
    // Tambahkan event listener untuk tombol trailer
    const trailerBtn = card.querySelector('.watch-trailer-btn');
    if (trailerBtn) {
        trailerBtn.addEventListener('click', function() {
            openVideoModal(movie);
        });
    }
    
    return card;
}

function createTVSeriesCard(series, isInWatchlist = false, isWatched = false) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.setAttribute('data-id', series.id);
    
    // Cek apakah series sudah ada di watchlist
    const watchlist = JSON.parse(localStorage.getItem('watchlist'));
    const watchlistItem = watchlist.find(item => item.id === series.id);
    const inWatchlist = !!watchlistItem;
    const watched = inWatchlist ? watchlistItem.watched : false;
    
    // Cek apakah series sudah ada di favorites
    const favorites = JSON.parse(localStorage.getItem('favorites'));
    const isFavorite = favorites.includes(series.id);
    
    card.innerHTML = `
        <img src="${series.poster}" alt="${series.title}" class="movie-poster" onerror="this.src='${fallbackImage}'">
        <div class="movie-info">
            <h3 class="movie-title">${series.title}</h3>
            <div class="movie-meta">
                <span>${series.year}</span>
                <span class="movie-rating"><i class="fas fa-star"></i> ${series.rating}</span>
            </div>
            <p>${series.seasons} Season${series.seasons > 1 ? 's' : ''}</p>
            <div class="movie-actions">
                <div class="action-buttons">
                    <button class="action-btn watchlist-btn ${inWatchlist ? 'in-watchlist' : ''}" data-id="${series.id}">
                        <i class="fas ${inWatchlist ? 'fa-check' : 'fa-plus'}"></i> 
                        ${inWatchlist ? (watched ? 'Ditonton' : 'Ditambahkan') : 'Watchlist'}
                    </button>
                    <button class="action-btn favorite-btn ${isFavorite ? 'favorited' : ''}" data-id="${series.id}">
                        <i class="fas ${isFavorite ? 'fa-heart' : 'fa-heart'}"></i>
                    </button>
                </div>
                ${series.trailerId ? `<button class="watch-trailer-btn" data-id="${series.id}">
                    <i class="fas fa-play"></i> Trailer
                </button>` : ''}
            </div>
        </div>
    `;
    
    // Tambahkan event listener untuk tombol watchlist
    const watchlistBtn = card.querySelector('.watchlist-btn');
    watchlistBtn.addEventListener('click', function() {
        toggleWatchlist(series.id, this);
    });
    
    // Tambahkan event listener untuk tombol favorite
    const favoriteBtn = card.querySelector('.favorite-btn');
    favoriteBtn.addEventListener('click', function() {
        toggleFavorite(series.id, this);
    });
    
    // Tambahkan event listener untuk tombol trailer
    const trailerBtn = card.querySelector('.watch-trailer-btn');
    if (trailerBtn) {
        trailerBtn.addEventListener('click', function() {
            openVideoModal(series);
        });
    }
    
    return card;
}

function createAnimeCard(anime, isInWatchlist = false, isWatched = false) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.setAttribute('data-id', anime.id);
    
    // Cek apakah anime sudah ada di watchlist
    const watchlist = JSON.parse(localStorage.getItem('watchlist'));
    const watchlistItem = watchlist.find(item => item.id === anime.id);
    const inWatchlist = !!watchlistItem;
    const watched = inWatchlist ? watchlistItem.watched : false;
    
    // Cek apakah anime sudah ada di favorites
    const favorites = JSON.parse(localStorage.getItem('favorites'));
    const isFavorite = favorites.includes(anime.id);
    
    card.innerHTML = `
        <img src="${anime.poster}" alt="${anime.title}" class="movie-poster" onerror="this.src='${fallbackImage}'">
        <div class="movie-info">
            <h3 class="movie-title">${anime.title}</h3>
            <div class="movie-meta">
                <span>${anime.year}</span>
                <span class="movie-rating"><i class="fas fa-star"></i> ${anime.rating}</span>
            </div>
            <p>${anime.seasons} Season${anime.seasons > 1 ? 's' : ''}</p>
            <div class="movie-actions">
                <div class="action-buttons">
                    <button class="action-btn watchlist-btn ${inWatchlist ? 'in-watchlist' : ''}" data-id="${anime.id}">
                        <i class="fas ${inWatchlist ? 'fa-check' : 'fa-plus'}"></i> 
                        ${inWatchlist ? (watched ? 'Ditonton' : 'Ditambahkan') : 'Watchlist'}
                    </button>
                    <button class="action-btn favorite-btn ${isFavorite ? 'favorited' : ''}" data-id="${anime.id}">
                        <i class="fas ${isFavorite ? 'fa-heart' : 'fa-heart'}"></i>
                    </button>
                </div>
                ${anime.trailerId ? `<button class="watch-trailer-btn" data-id="${anime.id}">
                    <i class="fas fa-play"></i> Trailer
                </button>` : ''}
            </div>
        </div>
    `;
    
    // Tambahkan event listener untuk tombol watchlist
    const watchlistBtn = card.querySelector('.watchlist-btn');
    watchlistBtn.addEventListener('click', function() {
        toggleWatchlist(anime.id, this);
    });
    
    // Tambahkan event listener untuk tombol favorite
    const favoriteBtn = card.querySelector('.favorite-btn');
    favoriteBtn.addEventListener('click', function() {
        toggleFavorite(anime.id, this);
    });
    
    // Tambahkan event listener untuk tombol trailer
    const trailerBtn = card.querySelector('.watch-trailer-btn');
    if (trailerBtn) {
        trailerBtn.addEventListener('click', function() {
            openVideoModal(anime);
        });
    }
    
    return card;
}

function toggleWatchlist(itemId, button) {
    const watchlist = JSON.parse(localStorage.getItem('watchlist'));
    const index = watchlist.findIndex(item => item.id === itemId);
    
    if (index === -1) {
        // Tambahkan ke watchlist
        watchlist.push({
            id: itemId,
            addedDate: new Date().toISOString(),
            watched: false
        });
        
        button.innerHTML = '<i class="fas fa-check"></i> Ditambahkan';
        button.classList.add('in-watchlist');
        
        showNotification('Item berhasil ditambahkan ke watchlist!');
    } else {
        // Jika sudah di watchlist, toggle status ditonton
        if (watchlist[index].watched) {
            // Hapus dari watchlist
            watchlist.splice(index, 1);
            
            button.innerHTML = '<i class="fas fa-plus"></i> Watchlist';
            button.classList.remove('in-watchlist');
            
            showNotification('Item berhasil dihapus dari watchlist!');
        } else {
            // Tandai sebagai sudah ditonton
            watchlist[index].watched = true;
            
            button.innerHTML = '<i class="fas fa-check"></i> Ditonton';
            button.classList.add('in-watchlist');
            
            showNotification('Item ditandai sebagai sudah ditonton!');
        }
    }
    
    // Simpan ke localStorage
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    
    // Perbarui tampilan watchlist
    loadWatchlistPreview();
    
    // Jika di halaman watchlist atau top10, perbarui juga
    if (document.getElementById('watchlist-page').classList.contains('active')) {
        loadWatchlistPage();
    }
    if (document.getElementById('top10-page').classList.contains('active')) {
        loadTop10();
    }
}

function toggleFavorite(itemId, button) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const index = favorites.indexOf(itemId);
    
    if (index === -1) {
        // Tambahkan ke favorites
        favorites.push(itemId);
        if (button) {
            button.innerHTML = '<i class="fas fa-heart" style="color: #e94560;"></i>';
            button.classList.add('favorited');
        }
        showNotification('Ditambahkan ke favorit! ❤️');
    } else {
        // Hapus dari favorites
        favorites.splice(index, 1);
        if (button) {
            button.innerHTML = '<i class="fas fa-heart"></i>';
            button.classList.remove('favorited');
        }
        showNotification('Dihapus dari favorit! 💔');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // Update semua tombol favorit di halaman
    updateAllFavoriteButtons();
}

// FUNCTION BARU: Update semua tombol favorit di halaman
function updateAllFavoriteButtons() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        const itemId = parseInt(btn.getAttribute('data-id'));
        if (favorites.includes(itemId)) {
            btn.innerHTML = '<i class="fas fa-heart" style="color: #e94560;"></i>';
            btn.classList.add('favorited');
        } else {
            btn.innerHTML = '<i class="fas fa-heart"></i>';
            btn.classList.remove('favorited');
        }
    });
}

// FUNCTION BARU: Update semua tombol di card
function updateCardButtons(cardElement, itemId) {
    const watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    const watchlistBtn = cardElement.querySelector('.watchlist-btn');
    const favoriteBtn = cardElement.querySelector('.favorite-btn');
    const trailerBtn = cardElement.querySelector('.watch-trailer-btn');
    
    // Update watchlist button
    const watchlistItem = watchlist.find(w => w.id === itemId);
    if (watchlistItem) {
        watchlistBtn.innerHTML = '<i class="fas fa-check"></i> ' + (watchlistItem.watched ? 'Ditonton' : 'Ditambahkan');
        watchlistBtn.classList.add('in-watchlist');
    }
    
    // Update favorite button
    if (favorites.includes(itemId)) {
        favoriteBtn.innerHTML = '<i class="fas fa-heart" style="color: #e94560;"></i>';
        favoriteBtn.classList.add('favorited');
    }
    
    // Add event listeners
    if (watchlistBtn) {
        watchlistBtn.addEventListener('click', function() {
            toggleWatchlist(itemId, this);
        });
    }
    
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', function() {
            toggleFavorite(itemId, this);
        });
    }
    
    if (trailerBtn) {
        const item = allItems.find(m => m.id === itemId);
        if (item) {
            trailerBtn.addEventListener('click', function() {
                openVideoModal(item);
            });
        }
    }
}

function performSearch(searchTerm) {
    // Cari di semua item
    const results = allItems.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (results.length > 0) {
        // Tampilkan hasil di halaman movies
        navigateToPage('movies');
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const moviesLink = document.querySelector('.nav-link[data-page="movies"]');
        if (moviesLink) moviesLink.classList.add('active');
        
        // Filter movies grid untuk menampilkan hasil pencarian
        const moviesGrid = document.getElementById('all-movies');
        if (!moviesGrid) return;
        
        moviesGrid.innerHTML = '';
        
        results.forEach(item => {
            if (item.type === 'movie') {
                moviesGrid.appendChild(createMovieCard(item));
            } else if (item.type === 'tv') {
                moviesGrid.appendChild(createTVSeriesCard(item));
            } else if (item.type === 'anime') {
                moviesGrid.appendChild(createAnimeCard(item));
            }
        });
        
        showNotification(`Ditemukan ${results.length} hasil untuk "${searchTerm}"`);
    } else {
        showNotification(`Tidak ditemukan hasil untuk "${searchTerm}"`);
    }
}

function showNotification(message) {
    // Buat elemen notifikasi
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--highlight);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: var(--shadow);
        z-index: 1000;
        transform: translateX(150%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Tampilkan notifikasi
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Sembunyikan notifikasi setelah 3 detik
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}
