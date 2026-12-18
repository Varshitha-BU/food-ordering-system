# Royal Feast — Static Website Container
FROM nginx:1.27-alpine

# Remove default Nginx welcome assets
RUN rm -rf /usr/share/nginx/html/*

# Copy static HTML, CSS, JavaScript, and local image assets
COPY index.html menu.html about.html contact.html login.html style.css script.js /usr/share/nginx/html/
COPY src/assets/images /usr/share/nginx/html/src/assets/images

# Add lightweight Nginx config with sensible caching and security headers
RUN printf 'server {\n\
    listen 80;\n\
    server_name localhost;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    add_header X-Content-Type-Options nosniff;\n\
    add_header X-Frame-Options SAMEORIGIN;\n\
    add_header Referrer-Policy strict-origin-when-cross-origin;\n\
    location / {\n\
        try_files $uri $uri/ =404;\n\
    }\n\
    location ~* \\.(jpg|jpeg|png|webp|svg|css|js)$ {\n\
        expires 7d;\n\
        add_header Cache-Control "public, max-age=604800";\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
